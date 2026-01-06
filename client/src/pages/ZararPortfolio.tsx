import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { ExternalLink, Instagram, Mail, Video, Globe, MapPin, Calendar, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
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

const categories = ["All", "Web Design", "Applications", "Web Development"];

export default function ZararPortfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const { data: allItems = [] } = useQuery<PortfolioItem[]>({
    queryKey: ["/api/portfolio"],
  });
  
  const dbProjects = allItems.filter(item => 
    item.clientName?.toLowerCase() === 'zarar'
  );

  const staticProjects = [
    {
      id: "static-1",
      title: "Elite Stitchez",
      url: "https://elitestitchez.ca",
      desc: "Custom embroidery business website built from scratch",
      tags: ["Web Design", "E-commerce"],
      image: eliteStitchezImg,
      type: "web",
      category: "Web Design"
    }
  ];

  const allProjects = [
    ...staticProjects.map(p => ({ ...p, isStatic: true })),
    ...dbProjects.map(p => ({ 
      ...p, 
      isStatic: false, 
      category: p.type === 'video' ? 'Applications' : 'Web Development',
      desc: p.description,
      image: p.imageUrl
    }))
  ];

  const filteredProjects = activeCategory === "All" 
    ? allProjects 
    : allProjects.filter(p => p.category === activeCategory || p.tags?.includes(activeCategory));

  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <motion.aside 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:w-80 lg:min-h-screen lg:sticky lg:top-0 p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-primary/10 bg-card/30"
        >
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Avatar */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="w-24 h-24 mb-6 rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent p-[2px] shadow-[0_0_30px_rgba(0,255,255,0.3)]"
            >
              <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                <span className="text-3xl font-display font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">Z</span>
              </div>
            </motion.div>

            {/* Name */}
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-display font-bold mb-2"
            >
              Zarar
            </motion.h1>

            {/* Role Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mb-6"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium border border-primary/30">
                Web Developer
              </span>
            </motion.div>

            {/* Info List */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full space-y-4 mb-8"
            >
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Email</p>
                  <p className="text-foreground">zarar@yzautomation.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Instagram className="w-4 h-4 text-secondary" />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Instagram</p>
                  <p className="text-foreground">@zm_.416</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Location</p>
                  <p className="text-foreground">Toronto, Canada</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs">Availability</p>
                  <p className="text-foreground">Open to projects</p>
                </div>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex gap-3"
            >
              <a
                href="https://www.instagram.com/zm_.416"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-zarar-instagram"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 flex items-center justify-center hover:border-primary transition-colors"
              >
                <Instagram className="w-5 h-5 text-primary" />
              </a>
              <a
                href="mailto:zarar@yzautomation.com"
                data-testid="button-zarar-email"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-secondary/20 to-accent/20 border border-secondary/30 flex items-center justify-center hover:border-secondary transition-colors"
              >
                <Mail className="w-5 h-5 text-secondary" />
              </a>
            </motion.div>
          </div>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 lg:pt-16">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
          >
            <h2 className="text-3xl font-display font-bold">Portfolio</h2>
            
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  data-testid={`tab-category-${cat.toLowerCase().replace(' ', '-')}`}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(0,255,255,0.3)]"
                      : "bg-card border border-primary/20 text-muted-foreground hover:text-foreground hover:border-primary/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Portfolio Grid */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, i) => (
              <motion.a
                key={project.isStatic ? project.id : `db-${project.id}`}
                href={project.url || (project as any).videoUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="block group"
                data-testid={`card-zarar-project-${i}`}
              >
                <Card className="h-full bg-card/50 border-primary/10 hover:border-primary/40 transition-all overflow-hidden hover:shadow-[0_0_30px_rgba(0,255,255,0.1)] backdrop-blur-sm">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    {project.image ? (
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
                        <Globe className="w-12 h-12 text-primary/30" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-60" />
                    
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform">
                        <ExternalLink className="w-5 h-5 text-primary-foreground" />
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-xs text-primary font-medium mb-1">{project.category}</p>
                        <h3 className="text-lg font-display font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-2">{project.desc}</p>
                  </div>
                </Card>
              </motion.a>
            ))}
            
            {filteredProjects.length === 0 && (
              <div className="col-span-full text-center py-16">
                <p className="text-muted-foreground">No projects in this category yet.</p>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
