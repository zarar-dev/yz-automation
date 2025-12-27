import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import heroBg from "@assets/generated_images/dark_futuristic_network_background_with_glowing_nodes.png";

export default function Portfolio() {
  const projects = [
    {
      title: "SaaS Launch Trailer",
      client: "FlowState App",
      desc: "A cinematic 3D promo video featuring high-fidelity motion graphics and UI walkthrough for a productivity tool.",
      tags: ["Video Production", "SaaS", "3D Motion"],
      stats: "2M+ Views",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "FinTech Web Platform",
      client: "NeoBank",
      desc: "Designed and developed a complete neo-banking interface with real-time transaction tracking and global security compliance.",
      tags: ["Web Design", "Development", "FinTech"],
      stats: "50k Active Users",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Legal Firm Automation",
      client: "Davis & Partners",
      desc: "Implemented a 24/7 intake AI that qualifies personal injury leads and instantly books consultations for attorneys.",
      tags: ["Voice AI", "Legal", "CRM Sync"],
      stats: "+40% Conversion Rate",
      image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Real Estate Booking Bot",
      client: "Skyline Properties",
      desc: "SMS and Voice agent that handles property inquiries, qualifies buyers based on budget, and schedules viewings.",
      tags: ["Real Estate", "Scheduling", "SMS"],
      stats: "150+ Hours Saved/Mo",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "MedSpa Client Retention",
      client: "Glow Wellness",
      desc: "Automated follow-up system that reactivates dormant clients and handles appointment reminders to reduce no-shows.",
      tags: ["Healthcare", "Retention", "Email"],
      stats: "$25k Revenue Recovered",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "E-Commerce Support AI",
      client: "TechGear Co.",
      desc: "Customer support AI that handles order status queries, returns, and product questions, escalating only complex issues.",
      tags: ["E-Commerce", "Support", "Chatbot"],
      stats: "80% Ticket Deflection",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Our Work</h1>
          <p className="text-xl text-muted-foreground">
            Real results for real businesses. See how we've helped companies scale with automation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full bg-card border-white/10 hover:border-primary/50 transition-colors overflow-hidden group">
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="text-xs font-bold bg-primary/20 text-primary px-2 py-1 rounded border border-primary/20 backdrop-blur-sm">
                      {project.stats}
                    </span>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl font-display mb-1">{project.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">Client: {project.client}</p>
                    </div>
                    <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="rounded-md">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
