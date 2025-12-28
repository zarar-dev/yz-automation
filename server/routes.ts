import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema, insertPortfolioItemSchema } from "../shared/schema";
import { getUncachableResendClient } from "./resend";
import { getUncachableStripeClient, getStripePublishableKey } from "./stripeClient";
import { visitorTracker } from "./visitorTracking";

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

  app.get("/api/retell/calls", async (_req, res) => {
    if (!process.env.RETELL_API_KEY) {
      console.warn("RETELL_API_KEY is not set");
      return res.status(500).json({ message: "Retell API key not configured" });
    }

    try {
      console.log("Fetching calls from Retell AI...");
      const response = await fetch("https://api.retellai.com/v2/list-calls", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RETELL_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Retell API error (${response.status}):`, errorText);
        throw new Error(`Retell API error: ${response.statusText}`);
      }

      const data = await response.json();
      const calls = Array.isArray(data) ? data : (data.data || []);
      console.log(`Successfully fetched ${calls.length} calls from Retell.`);
      res.json(calls);
    } catch (error: any) {
      console.error("Retell Proxy Error:", error);
      res.status(500).json({ message: error.message || "Failed to fetch Retell data" });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, service, businessName, message } = req.body;
      
      if (!name || !email || !service || !businessName || !message) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const { client, fromEmail } = await getUncachableResendClient();
      
      console.log(`Attempting to send contact email from ${fromEmail} to Zarar...`);
      await client.emails.send({
        from: fromEmail,
        to: ["zarar@yzautomation.com"],
        subject: `New Inquiry: ${service} - ${businessName}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Service:</strong> ${service}</p>
          <p><strong>Business Name:</strong> ${businessName}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <hr />
          <p><small>Note: This email was also intended for yusuf@yzautomation.com, but Resend is currently in sandbox mode.</small></p>
        `
      });

      res.json({ success: true, message: "Email sent successfully" });
    } catch (error: any) {
      console.error("Contact form error:", error);
      res.status(500).json({ message: error.message || "Failed to send email" });
    }
  });

  app.post("/api/quote", async (req, res) => {
    try {
      const { name, email, businessName, services, budget, timeline, details } = req.body;
      
      if (!name || !email || !businessName || !services?.length || !budget || !timeline) {
        return res.status(400).json({ message: "Required fields are missing" });
      }

      const { client, fromEmail } = await getUncachableResendClient();
      
      const serviceNames = services.join(", ");
      const budgetLabels: Record<string, string> = {
        "under-1k": "Under $1,000",
        "1k-5k": "$1,000 - $5,000",
        "5k-15k": "$5,000 - $15,000",
        "15k-plus": "$15,000+"
      };
      const timelineLabels: Record<string, string> = {
        "asap": "ASAP (1-2 weeks)",
        "1-month": "Within 1 Month",
        "2-3-months": "2-3 Months",
        "flexible": "Flexible"
      };

      console.log(`Attempting to send quote email from ${fromEmail} to Zarar...`);
      const emailResponse = await client.emails.send({
        from: fromEmail,
        to: ["zarar@yzautomation.com"],
        subject: `New Quote Request: ${businessName} - ${budgetLabels[budget] || budget}`,
        html: `
          <h2>New Quote Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Business Name:</strong> ${businessName}</p>
          <p><strong>Services Requested:</strong> ${serviceNames}</p>
          <p><strong>Budget Range:</strong> ${budgetLabels[budget] || budget}</p>
          <p><strong>Timeline:</strong> ${timelineLabels[timeline] || timeline}</p>
          <p><strong>Additional Details:</strong></p>
          <p>${details ? details.replace(/\n/g, '<br>') : 'None provided'}</p>
          <hr />
          <p><small>Note: This email was also intended for yusuf@yzautomation.com, but Resend is currently in sandbox mode.</small></p>
        `
      });
      console.log("Email service response:", emailResponse);

      res.json({ success: true, message: "Quote request sent successfully" });
    } catch (error: any) {
      console.error("Quote request error:", error);
      res.status(500).json({ message: error.message || "Failed to send quote request" });
    }
  });

  app.get("/api/visitors/stats", async (_req, res) => {
    try {
      const stats = visitorTracker.getHttpStats();
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ message: "Failed to fetch visitor stats" });
    }
  });

  app.get("/api/stripe/publishable-key", async (_req, res) => {
    try {
      const key = await getStripePublishableKey();
      res.json({ publishableKey: key });
    } catch (error: any) {
      console.error("Failed to get Stripe publishable key:", error);
      res.status(500).json({ message: "Failed to get Stripe key" });
    }
  });

  app.post("/api/stripe/create-invoice", async (req, res) => {
    try {
      console.log("Creating invoice with data:", JSON.stringify(req.body));
      const { customerEmail, customerName, items, dueDate, memo } = req.body;
      
      if (!customerEmail || !items?.length) {
        console.log("Invoice validation failed - missing email or items");
        return res.status(400).json({ message: "Customer email and items are required" });
      }

      console.log("Getting Stripe client...");
      const stripe = await getUncachableStripeClient();
      console.log("Stripe client obtained successfully");

      let customer = (await stripe.customers.list({ email: customerEmail, limit: 1 })).data[0];
      
      if (!customer) {
        customer = await stripe.customers.create({
          email: customerEmail,
          name: customerName || undefined,
        });
      }

      const invoice = await stripe.invoices.create({
        customer: customer.id,
        collection_method: 'send_invoice',
        days_until_due: dueDate ? Math.ceil((new Date(dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : 30,
        description: memo || undefined,
      });

      for (const item of items) {
        await stripe.invoiceItems.create({
          customer: customer.id,
          invoice: invoice.id,
          amount: Math.round(item.amount * 100),
          currency: 'usd',
          description: item.description,
        });
      }

      const finalizedInvoice = await stripe.invoices.finalizeInvoice(invoice.id);
      await stripe.invoices.sendInvoice(invoice.id);

      res.json({ 
        success: true, 
        invoiceId: finalizedInvoice.id,
        invoiceUrl: finalizedInvoice.hosted_invoice_url,
        invoicePdf: finalizedInvoice.invoice_pdf,
      });
    } catch (error: any) {
      console.error("Invoice creation error:", error);
      res.status(500).json({ message: error.message || "Failed to create invoice" });
    }
  });

  app.get("/api/stripe/invoices", async (_req, res) => {
    try {
      const stripe = await getUncachableStripeClient();
      const invoices = await stripe.invoices.list({ limit: 50 });
      
      res.json(invoices.data.map(inv => ({
        id: inv.id,
        customerEmail: inv.customer_email,
        customerName: inv.customer_name,
        amount: inv.amount_due / 100,
        status: inv.status,
        dueDate: inv.due_date ? new Date(inv.due_date * 1000).toISOString() : null,
        createdAt: new Date(inv.created * 1000).toISOString(),
        hostedUrl: inv.hosted_invoice_url,
        pdfUrl: inv.invoice_pdf,
      })));
    } catch (error: any) {
      console.error("Failed to fetch invoices:", error);
      res.status(500).json({ message: error.message || "Failed to fetch invoices" });
    }
  });

  // Portfolio routes
  app.get("/api/portfolio", async (_req, res) => {
    try {
      const items = await storage.getPortfolioItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch portfolio items" });
    }
  });

  app.post("/api/portfolio", async (req, res) => {
    try {
      const parsed = insertPortfolioItemSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid portfolio data", errors: parsed.error.errors });
      }
      const item = await storage.createPortfolioItem(parsed.data);
      res.status(201).json(item);
    } catch (error) {
      res.status(500).json({ message: "Failed to create portfolio item" });
    }
  });

  app.put("/api/portfolio/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updated = await storage.updatePortfolioItem(id, req.body);
      if (!updated) {
        return res.status(404).json({ message: "Portfolio item not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: "Failed to update portfolio item" });
    }
  });

  app.delete("/api/portfolio/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deletePortfolioItem(id);
      if (!deleted) {
        return res.status(404).json({ message: "Portfolio item not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete portfolio item" });
    }
  });

  return httpServer;
}
