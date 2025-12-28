import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Clock, Video, Globe, Bot, ExternalLink, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import eliteStitchezImg from "@assets/image_1766814737091.png";
import eliteStitchezVideo from "@assets/elite_stitchez_video_1_1766815865009.MP4";

export default function Portfolio() {
  const businessCategories = [
    { icon: <Video className="w-8 h-8" />, title: "Video Production", desc: "SaaS promos, product demos, and cinematic trailers" },
    { icon: <Globe className="w-8 h-8" />, title: "Web Development", desc: "Custom websites and web applications" },
    { icon: <Bot className="w-8 h-8" />, title: "AI Automation", desc: "Voice agents, chatbots, and workflow automation" },
  ];

  const businessProjects = [
    {
      title: "Elite Stitchez",
      url: "https://elitestitchez.ca",
      desc: "Full website development for a custom embroidery and apparel company",
      tags: ["Web Development", "Client Work"],
      image: eliteStitchezImg
    }
  ];

  const videoProjects = [
    {
      title: "Elite Stitchez Promo",
      desc: "SaaS-style promotional video showcasing custom embroidery services",
      tags: ["Video Production", "SaaS Promo"],
      video: eliteStitchezVideo
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-16 mb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm font-medium text-primary">Our Work</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-lime-400">Portfolio</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              A showcase of our work across video production, web development, and AI automation.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {businessCategories.map((cat, i) => {
              const colors = [
                { border: "border-cyan-500/30 hover:border-cyan-400", bg: "bg-cyan-500/20", text: "text-cyan-400" },
                { border: "border-fuchsia-500/30 hover:border-fuchsia-400", bg: "bg-fuchsia-500/20", text: "text-fuchsia-400" },
                { border: "border-lime-500/30 hover:border-lime-400", bg: "bg-lime-500/20", text: "text-lime-400" },
              ][i];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.2 } }}
                >
                  <Card className={`h-full bg-card border ${colors.border} transition-all text-center p-8 hover:shadow-lg`}>
                    <div className={`mb-6 p-4 rounded-xl ${colors.bg} w-fit mx-auto ${colors.text}`}>
                      {cat.icon}
                    </div>
                    <h3 className={`text-xl font-display font-bold mb-2 ${colors.text}`}>{cat.title}</h3>
                    <p className="text-muted-foreground text-sm">{cat.desc}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-fuchsia-500/50 to-transparent" />
            <h2 className="text-3xl font-display font-bold text-fuchsia-400">Video Production</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-fuchsia-500/50 to-transparent" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {videoProjects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                className="group"
                data-testid={`card-video-project-${i}`}
              >
                <Card className="h-full bg-card border-fuchsia-500/20 hover:border-fuchsia-400/60 transition-all overflow-hidden hover:shadow-[0_0_40px_rgba(255,0,255,0.2)]">
                  <div className="aspect-video overflow-hidden relative bg-black">
                    <video 
                      src={project.video}
                      className="w-full h-full object-contain"
                      controls
                      playsInline
                      preload="auto"
                      muted
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-display font-bold text-fuchsia-400">{project.title}</h3>
                      <Play className="w-5 h-5 text-fuchsia-400" />
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{project.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
            <h2 className="text-3xl font-display font-bold text-cyan-400">Web Development</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {businessProjects.map((project, i) => (
              <motion.a
                key={i}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                className="block group"
                data-testid={`card-business-project-${i}`}
              >
                <Card className="h-full bg-card border-cyan-500/20 hover:border-cyan-400/60 transition-all overflow-hidden hover:shadow-[0_0_40px_rgba(0,255,255,0.2)]">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-display font-bold text-cyan-400">{project.title}</h3>
                      <ExternalLink className="w-5 h-5 text-cyan-400" />
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{project.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.a>
            ))}
          </div>

          <div className="rounded-3xl border border-lime-500/20 bg-gradient-to-br from-lime-500/5 to-cyan-500/5 p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-fuchsia-500/5 to-lime-500/5" />
            <div className="relative z-10">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-fuchsia-500/20 to-lime-500/20 flex items-center justify-center mx-auto mb-6">
                <Clock className="w-10 h-10 text-lime-400" />
              </div>
              <h3 className="text-3xl font-display font-bold mb-3">
                More <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-lime-400">Projects</span> Coming Soon
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-8">
                We're currently curating more of our best work to showcase here.
              </p>
            </div>
            <a 
              href="https://www.instagram.com/yz_automation" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:underline"
              data-testid="link-portfolio-instagram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465C9.673 2.013 10.03 2 12.48 2h-.165zm-5.27 4.993c0 1.002.82 1.815 1.822 1.815.996 0 1.815-.813 1.815-1.815 0-.996-.819-1.815-1.815-1.815-.996 0-1.822.813-1.822 1.815zm5.1 11.085c-2.82 0-5.115-2.295-5.115-5.115 0-2.82 2.295-5.115 5.115-5.115 2.82 0 5.115 2.295 5.115 5.115 0 2.82-2.295 5.115-5.115 5.115zm0-8.412c-1.823 0-3.298 1.475-3.298 3.297 0 1.823 1.475 3.298 3.298 3.298 1.823 0 3.298-1.475 3.298-3.298 0-1.822-1.475-3.297-3.298-3.297z" clipRule="evenodd" /></svg>
              Follow us on Instagram for updates
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
