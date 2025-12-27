import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import eliteStitchezImg from "@assets/image_1766814737091.png";

export default function ZararPortfolio() {
  const projects = [
    {
      title: "Elite Stitchez",
      url: "https://elitestitchez.ca",
      desc: "A personal project - built this website for a custom embroidery business from the ground up",
      tags: ["Web Design", "Personal Project"],
      image: eliteStitchezImg
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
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
                  href="https://www.instagram.com/zm_.416"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="button-zarar-instagram"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465C9.673 2.013 10.03 2 12.48 2h-.165zm-5.27 4.993c0 1.002.82 1.815 1.822 1.815.996 0 1.815-.813 1.815-1.815 0-.996-.819-1.815-1.815-1.815-.996 0-1.822.813-1.822 1.815zm5.1 11.085c-2.82 0-5.115-2.295-5.115-5.115 0-2.82 2.295-5.115 5.115-5.115 2.82 0 5.115 2.295 5.115 5.115 0 2.82-2.295 5.115-5.115 5.115zm0-8.412c-1.823 0-3.298 1.475-3.298 3.297 0 1.823 1.475 3.298 3.298 3.298 1.823 0 3.298-1.475 3.298-3.298 0-1.822-1.475-3.297-3.298-3.297z" clipRule="evenodd" /></svg>
                  @zm_.416
                </a>
                <a
                  href="mailto:zarar@yzautomation.com"
                  data-testid="button-zarar-email"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-primary/30 text-foreground font-medium hover:bg-primary/10 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  zarar@yzautomation.com
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Selected Work */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-3xl font-display font-bold mb-8">Selected Work</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.a
                key={i}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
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
      </div>
    </div>
  );
}
