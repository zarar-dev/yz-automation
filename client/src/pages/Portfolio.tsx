import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Clock, Video, Globe, Bot, User, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import eliteStitchezImg from "@assets/stock_images/embroidery_custom_ap_90be73e6.jpg";

export default function Portfolio() {
  const businessCategories = [
    { icon: <Video className="w-8 h-8" />, title: "Video Production", desc: "SaaS promos, product demos, and cinematic trailers" },
    { icon: <Globe className="w-8 h-8" />, title: "Web Development", desc: "Custom websites and web applications" },
    { icon: <Bot className="w-8 h-8" />, title: "AI Automation", desc: "Voice agents, chatbots, and workflow automation" },
  ];

  const zararProjects = [
    {
      title: "Elite Stitchez",
      url: "https://elitestitchez.ca",
      desc: "A personal project - built this website for a custom embroidery business from the ground up",
      tags: ["Web Design", "Personal Project"],
      image: eliteStitchezImg
    }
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

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Zarar's Personal Portfolio - Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-24"
        >
          <div className="relative rounded-3xl border border-primary/20 bg-card/50 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 py-16 px-8 text-center">
              {/* Logo/Avatar */}
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="w-28 h-28 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent p-[2px] shadow-[0_0_40px_rgba(0,255,255,0.3)]"
              >
                <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                  <span className="text-4xl font-display font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">Z</span>
                </div>
              </motion.div>

              {/* Role Title */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block mb-4"
              >
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">Developer & Founder</span>
              </motion.div>

              {/* Name */}
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl font-display font-bold mb-6"
              >
                Zarar
              </motion.h1>

              {/* Bio */}
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-muted-foreground max-w-md mx-auto mb-10 leading-relaxed"
              >
                Building digital experiences that drive results. Full-stack developer passionate about creating innovative solutions.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <a
                  href="https://www.instagram.com/yz_automation"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="button-zarar-instagram"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465C9.673 2.013 10.03 2 12.48 2h-.165zm-5.27 4.993c0 1.002.82 1.815 1.822 1.815.996 0 1.815-.813 1.815-1.815 0-.996-.819-1.815-1.815-1.815-.996 0-1.822.813-1.822 1.815zm5.1 11.085c-2.82 0-5.115-2.295-5.115-5.115 0-2.82 2.295-5.115 5.115-5.115 2.82 0 5.115 2.295 5.115 5.115 0 2.82-2.295 5.115-5.115 5.115zm0-8.412c-1.823 0-3.298 1.475-3.298 3.297 0 1.823 1.475 3.298 3.298 3.298 1.823 0 3.298-1.475 3.298-3.298 0-1.822-1.475-3.297-3.298-3.297z" clipRule="evenodd" /></svg>
                  @yz_automation
                </a>
              </motion.div>
            </div>
          </div>

          {/* Selected Work */}
          <h3 className="text-2xl font-display font-bold mt-12 mb-6">Selected Work</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {zararProjects.map((project, i) => (
              <motion.a
                key={i}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="block group"
                data-testid={`card-zarar-project-${i}`}
              >
                <Card className="h-full bg-card border-primary/20 hover:border-primary/50 transition-all overflow-hidden hover:shadow-[0_0_30px_rgba(0,255,255,0.1)]">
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
                      <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                      <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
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
        </motion.div>

        {/* Business Portfolio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">YZ Automation Portfolio</h2>
          <p className="text-xl text-muted-foreground mb-12">
            A showcase of our work across video production, web development, and AI automation.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {businessCategories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <Card className="h-full bg-card border-primary/10 hover:border-primary/30 transition-colors text-center p-8">
                  <div className="mb-6 p-4 rounded-xl bg-primary/10 w-fit mx-auto text-primary">
                    {cat.icon}
                  </div>
                  <h3 className="text-xl font-display font-bold mb-2">{cat.title}</h3>
                  <p className="text-muted-foreground text-sm">{cat.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <h3 className="text-2xl font-display font-bold mb-6">Our Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {businessProjects.map((project, i) => (
              <motion.a
                key={i}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="block group"
                data-testid={`card-business-project-${i}`}
              >
                <Card className="h-full bg-card border-white/10 hover:border-primary/50 transition-all overflow-hidden hover:shadow-[0_0_30px_rgba(0,255,255,0.1)]">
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
                      <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                      <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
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

          <div className="rounded-2xl border border-white/5 bg-card/30 p-12 text-center">
            <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-display font-bold mb-2">More Projects Coming Soon</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              We're currently curating more of our best work to showcase here.
            </p>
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
