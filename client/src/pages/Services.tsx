import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Code, Video, Globe, LayoutDashboard, Rocket, Zap, ArrowRight, CheckCircle2, Sparkles, Phone, MessageSquare, Bot } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      title: "AI Voice Agents",
      icon: <Phone className="w-8 h-8" />,
      desc: "Natural-sounding AI agents that handle inbound support and outbound sales calls 24/7.",
      features: ["24/7 Availability", "Natural Voice Synthesis", "CRM Sync", "Instant Qualification"],
      gradient: "from-cyan-500/30 to-cyan-400/10",
      color: "text-cyan-400",
      borderColor: "border-cyan-500/30 hover:border-cyan-400/60",
      iconBg: "bg-cyan-500/20"
    },
    {
      title: "SaaS Promo Videos",
      icon: <Video className="w-8 h-8" />,
      desc: "Cinematic product trailers and high-fidelity motion graphics that make your SaaS look elite.",
      features: ["3D Animation", "Professional Scripting", "Pro Voiceovers", "UI Walkthroughs"],
      gradient: "from-fuchsia-500/30 to-pink-500/10",
      color: "text-fuchsia-400",
      borderColor: "border-fuchsia-500/30 hover:border-fuchsia-400/60",
      iconBg: "bg-fuchsia-500/20"
    },
    {
      title: "Custom Web Development",
      icon: <Globe className="w-8 h-8" />,
      desc: "High-performance websites and platforms built for speed, conversion, and global scale.",
      features: ["React/Next.js", "Full-stack Apps", "SEO Optimization", "Lightning Fast"],
      gradient: "from-lime-500/30 to-green-500/10",
      color: "text-lime-400",
      borderColor: "border-lime-500/30 hover:border-lime-400/60",
      iconBg: "bg-lime-500/20"
    }
  ];

  const additionalServices = [
    { icon: <MessageSquare />, title: "Lead Automation", desc: "Automated SMS/Email nurture sequences." },
    { icon: <Bot />, title: "Custom GPTs", desc: "Internal AI agents for your team." },
    { icon: <Zap />, title: "Workflow Design", desc: "Complex multi-step Zapier/Make automations." },
  ];

  return (
    <div className="min-h-screen pt-24 bg-background">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Modern Automation for Elite Businesses</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-display font-bold mb-6 tracking-tight">
              Scale With <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent drop-shadow-[0_0_20px_rgba(0,255,255,0.3)]">Intelligence</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
              We build the systems that work while you sleep. From AI voice agents to cinematic SaaS videos, we provide everything you need to dominate your market.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="rounded-full h-14 px-8 text-lg" asChild>
                <Link href="/quote">Start Your Project <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-24 border-y border-white/5 bg-card/10">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.01, transition: { duration: 0.3 } }}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`relative p-10 rounded-3xl border ${service.borderColor} bg-card transition-all duration-300 h-full flex flex-col`}>
                  <div className={`mb-8 p-4 rounded-2xl ${service.iconBg} w-fit ${service.color} group-hover:scale-110 transition-transform`}>
                    {service.icon}
                  </div>
                  <h3 className={`text-3xl font-display font-bold mb-4 ${service.color}`}>{service.title}</h3>
                  <p className="text-muted-foreground text-lg mb-8 leading-relaxed flex-grow">{service.desc}</p>
                  <ul className="space-y-4 mb-10">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm font-medium">
                        <CheckCircle2 className={`w-5 h-5 ${service.color}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-all" asChild>
                    <Link href="/quote">Learn More</Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Process</h2>
            <p className="text-muted-foreground text-lg">From initial discovery to full-scale deployment in 3 easy steps.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 -translate-y-1/2" />
            {[
              { title: "Discovery", desc: "We analyze your current bottlenecks and design a custom automation roadmap." },
              { title: "Build", desc: "Our elite engineers and creators build your AI agents, web apps, or videos." },
              { title: "Scale", desc: "We deploy the systems and provide ongoing support to ensure maximum ROI." },
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative z-10 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold mx-auto mb-6 shadow-lg shadow-primary/20">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="rounded-3xl bg-primary/10 p-12 md:p-20 text-center relative overflow-hidden group border border-primary/20">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-50" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Ready to dominate your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-lime-400">market</span>?</h2>
              <p className="text-xl text-muted-foreground mb-10">Get a custom quote for your project in less than 2 minutes.</p>
              <Button size="lg" className="rounded-full h-16 px-10 text-lg shadow-xl shadow-primary/25" asChild>
                <Link href="/quote">Get Started Today <Zap className="ml-2 w-5 h-5" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
