import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { ExternalLink, Instagram, Mail, Video, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import eliteStitchezImg from "@assets/image_1766814737091.png";

interface PortfolioItem {
  id: number;
  clientName: string;
  title: string;
  description: string;
  type: string;
  url: string | null;
  videoUrl: string | null;
  imageUrl: string | null;
  tags: string[] | null;
}

export default function ZararPortfolio() {
  // Fetch Zarar's projects from database
  const { data: allItems = [] } = useQuery<PortfolioItem[]>({
    queryKey: ["/api/portfolio"],
  });
  
  const dbProjects = allItems.filter(item => 
    item.clientName?.toLowerCase() === 'zarar'
  );

  const staticProjects = [
    {
      title: "Elite Stitchez",
      url: "https://elitestitchez.ca",
      desc: "A personal project - built this website for a custom embroidery business from the ground up",
      tags: ["Web Design", "Personal Project"],
      image: eliteStitchezImg,
      type: "web"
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
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-2xl" />
            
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
                  <Instagram className="w-5 h-5" />
                  @zm_.416
                </a>
                <a
                  href="mailto:zarar@yzautomation.com"
                  data-testid="button-zarar-email"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-primary/30 text-foreground font-medium hover:bg-primary/10 transition-colors"
                >
                  <Mail className="w-5 h-5" />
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
            {/* Static projects */}
            {staticProjects.map((project, i) => (
              <motion.a
                key={`static-${i}`}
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
            
            {/* Database projects for Zarar */}
            {dbProjects.map((project, i) => (
              <motion.a
                key={`db-${project.id}`}
                href={project.url || project.videoUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + (staticProjects.length + i) * 0.1 }}
                className="block group"
                data-testid={`card-zarar-db-project-${project.id}`}
              >
                <Card className="h-full bg-card border-primary/20 hover:border-primary/50 transition-all overflow-hidden hover:shadow-[0_0_30px_rgba(0,255,255,0.1)]">
                  <div className="h-48 overflow-hidden relative">
                    {project.type === 'video' && project.videoUrl ? (
                      <video 
                        src={project.videoUrl}
                        className="w-full h-full object-cover"
                        muted
                        playsInline
                      />
                    ) : project.imageUrl ? (
                      <img 
                        src={project.imageUrl} 
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-primary/10">
                        {project.type === 'video' ? <Video className="w-12 h-12 text-primary/50" /> : <Globe className="w-12 h-12 text-primary/50" />}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                      <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags?.map(tag => (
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
