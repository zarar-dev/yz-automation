import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Cpu, MessageSquare, Zap, Rocket, LayoutDashboard, ArrowUpRight } from "lucide-react";
import heroBg from "@assets/generated_images/minimalist_glassmorphic_hero_background_with_glowing_edges.png";
import aiAvatar from "@assets/generated_images/futuristic_ai_assistant_avatar_icon.png";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-background via-background/90 to-background" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-8xl font-display font-bold leading-tight mb-8 tracking-tighter">
                Building Digital <br />
                <span className="text-white/40">Excellence.</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl leading-relaxed">
                We craft exceptional digital experiences that drive results. YZ Automation combines cutting-edge AI with stunning design to elevate your online presence.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Button size="lg" className="text-lg px-10 h-16 font-display rounded-full bg-white text-black hover:bg-white/90">
                  View Our Work <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-10 h-16 font-display rounded-full border-white/20 hover:bg-white/5">
                  Get a Quote
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-32 bg-background border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Featured Projects</h2>
              <p className="text-muted-foreground">Recent work that defines our standard.</p>
            </div>
            <Button variant="link" className="text-primary hover:no-underline p-0 flex items-center gap-2">
              View all work <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "Simba's Hot Chicken",
                category: "Restaurant Website",
                image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200",
                tags: ["React", "Tailwind", "POS Integration"]
              },
              {
                title: "Mu'mini Market",
                category: "Vendor Registration",
                image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&q=80&w=1200",
                tags: ["TypeScript", "Full-Stack", "Stripe"]
              }
            ].map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-white/5">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-display font-bold mb-1">{project.title}</h3>
                    <p className="text-muted-foreground">{project.category}</p>
                  </div>
                  <div className="flex gap-2">
                    {project.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded border border-white/10 text-white/40">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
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
