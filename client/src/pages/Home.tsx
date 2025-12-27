import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Cpu, MessageSquare, Zap, Rocket, LayoutDashboard } from "lucide-react";
import heroBg from "@assets/generated_images/dark_futuristic_network_background_with_glowing_nodes.png";
import aiAvatar from "@assets/generated_images/futuristic_ai_assistant_avatar_icon.png";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 opacity-40"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />

        <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
              Your Competitor Has a Receptionist. <br />
              <span className="text-primary">You Have AI.</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Never miss an opportunity. Our AI agents handle calls, texts, and emails 24/7, qualifying leads and booking appointments automatically.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8 h-14 font-display">
                Start Automating <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 h-14 font-display">
                View Demo
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 glass-panel rounded-2xl p-6 border border-primary/20 shadow-2xl shadow-primary/10">
              <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-4">
                <img src={aiAvatar} alt="AI Assistant" className="w-12 h-12 rounded-full ring-2 ring-primary/50" />
                <div>
                  <h3 className="font-bold text-lg">YZ Agent</h3>
                  <div className="flex items-center gap-2 text-xs text-primary">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    Active & Listening
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="bg-white/5 rounded-lg p-3 rounded-tl-none ml-4">
                  <p className="text-sm text-muted-foreground">Lead #4928 calling...</p>
                  <p className="font-medium">"Hi, I'm looking for a quote on your enterprise plan."</p>
                </div>
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 rounded-tr-none mr-4 text-right">
                  <p className="text-sm text-primary/80">Thinking (0.1s)...</p>
                  <p className="font-medium">"I can certainly help with that. Based on your team size of 50, our Enterprise tier would be the best fit. Shall I schedule a demo?"</p>
                </div>
                <div className="flex justify-center py-2">
                  <span className="text-xs text-muted-foreground bg-black/20 px-3 py-1 rounded-full">Lead Qualified & Booked ✅</span>
                </div>
              </div>
            </div>
            
            {/* Decorative elements behind */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl z-0" />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-background relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Complete Automation Stack</h2>
            <p className="text-muted-foreground">From lead capture to closed deal, we automate the entire pipeline.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Bot className="w-10 h-10 text-primary" />,
                title: "AI Voice Agents",
                desc: "Natural-sounding voice assistants that can handle complex conversations, objections, and bookings."
              },
              {
                icon: <Rocket className="w-10 h-10 text-primary" />,
                title: "SaaS Promos",
                desc: "High-end cinematic trailers and walkthroughs that make your software look like a billion-dollar product."
              },
              {
                icon: <LayoutDashboard className="w-10 h-10 text-primary" />,
                title: "Custom Web Apps",
                desc: "Bespoke, high-performance websites and platforms built for scale and conversion."
              },
              {
                icon: <MessageSquare className="w-10 h-10 text-primary" />,
                title: "Multi-Channel SMS",
                desc: "Instant text follow-ups that nurture leads over weeks or months until they convert."
              },
              {
                icon: <Cpu className="w-10 h-10 text-primary" />,
                title: "CRM Integration",
                desc: "Seamlessly syncs with your existing tools. Airtable, HubSpot, Salesforce, and more."
              },
              {
                icon: <Zap className="w-10 h-10 text-primary" />,
                title: "Workflow Automation",
                desc: "Eliminate repetitive tasks and human error with robust, automated backend workflows."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-2xl bg-card border border-white/5 hover:border-primary/50 transition-colors"
              >
                <div className="mb-6 p-4 rounded-xl bg-primary/10 w-fit group-hover:bg-primary/20 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 font-display">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Portfolio Preview CTA */}
      <section className="py-24 border-t border-white/5">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">See What We've Built</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
            Check out our portfolio of custom automation solutions for real clients.
          </p>
          <Button size="lg" className="font-display" variant="secondary" asChild>
            <a href="/portfolio">View Portfolio</a>
          </Button>
        </div>
      </section>
    </div>
  );
}
