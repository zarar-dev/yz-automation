import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema } from "../shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/leads", async (_req, res) => {
    try {
      const leads = await storage.getLeads();
      res.json(leads);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch leads" });
    }
  });

  app.post("/api/leads", async (req, res) => {
    try {
      const parsed = insertLeadSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid lead data" });
      }
      const lead = await storage.createLead(parsed.data);
      res.status(201).json(lead);
    } catch (error) {
      res.status(500).json({ message: "Failed to create lead" });
    }
  });

  app.get("/api/transcripts", async (_req, res) => {
    try {
      const transcripts = await storage.getTranscripts();
      res.json(transcripts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch transcripts" });
    }
  });

  // Proxy route for Retell AI
  app.get("/api/retell/calls", async (_req, res) => {
    if (!process.env.RETELL_API_KEY) {
      console.warn("RETELL_API_KEY is not set");
      return res.status(500).json({ message: "Retell API key not configured" });
    }

    try {
      console.log("Fetching calls from Retell AI...");
      const response = await fetch("https://api.retellai.com/v2/list-calls", {
        headers: {
          Authorization: `Bearer ${process.env.RETELL_API_KEY}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Retell API error (${response.status}):`, errorText);
        throw new Error(`Retell API error: ${response.statusText}`);
      }

      const data = await response.json();
      console.log(`Successfully fetched ${data.length || 0} calls from Retell.`);
      res.json(data);
    } catch (error: any) {
      console.error("Retell Proxy Error:", error);
      res.status(500).json({ message: error.message || "Failed to fetch Retell data" });
    }
  });

  return httpServer;
}
