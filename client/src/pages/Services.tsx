import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Code, Video, Globe, LayoutDashboard, Rocket, Zap } from "lucide-react";
import studioImg from "@assets/generated_images/cinematic_workspace_with_glowing_screens_and_3d_ui_elements.png";

export default function Services() {
  const services = [
    {
      title: "Web Design & Development",
      icon: <Globe className="w-8 h-8" />,
      desc: "We build fast, responsive, and visually stunning websites that convert visitors into customers.",
      features: ["Custom UI/UX", "E-commerce", "Performance Optimization", "SEO Ready"]
    },
    {
      title: "SaaS Promo Videos",
      icon: <Video className="w-8 h-8" />,
      desc: "High-fidelity motion graphics and cinematic trailers that showcase your product's true potential.",
      features: ["3D Animation", "UI Walkthroughs", "Scriptwriting", "Pro Voiceovers"]
    },
    {
      title: "AI & Automation",
      icon: <Code className="w-8 h-8" />,
      desc: "Custom AI agents and automated workflows that handle your business operations while you sleep.",
      features: ["Voice AI", "CRM Integrations", "Lead Qualification", "Workflow Design"]
    }
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Our Capabilities</h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              We combine elite web engineering with cinematic production to help SaaS companies and businesses scale with authority.
            </p>
            <div className="grid gap-4">
              {["Visual Excellence", "Technical Precision", "Operational Efficiency"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full" />
            <img 
              src={studioImg} 
              alt="Studio" 
              className="relative z-10 rounded-2xl border border-white/5 shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl border border-white/5 bg-background hover:border-primary/50 transition-all group"
              >
                <div className="mb-6 p-4 rounded-xl bg-primary/10 w-fit group-hover:scale-110 transition-transform text-primary">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.desc}</p>
                <ul className="space-y-3">
                  {service.features.map((f) => (
                    <li key={f} className="text-sm flex items-center gap-2 text-muted-foreground">
                      <div className="w-1 h-1 rounded-full bg-primary" /> {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
