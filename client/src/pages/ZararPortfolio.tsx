import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { ExternalLink, Instagram, Mail, Video, Globe, MapPin, Calendar, Phone, Github, Linkedin } from "lucide-react";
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

const categories = ["All", "Web design", "Applications", "Web development"];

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
      desc: "Custom embroidery business website",
      tags: ["Web design"],
      image: eliteStitchezImg,
      type: "web",
      category: "Web design"
    }
  ];

  const allProjects = [
    ...staticProjects.map(p => ({ ...p, isStatic: true })),
    ...dbProjects.map(p => ({ 
      ...p, 
      isStatic: false, 
      category: p.type === 'video' ? 'Applications' : 'Web development',
      desc: p.description,
      image: p.imageUrl
    }))
  ];

  const filteredProjects = activeCategory === "All" 
    ? allProjects 
    : allProjects.filter(p => p.category === activeCategory || p.tags?.includes(activeCategory));

  return (
    <div className="min-h-screen pt-20 pb-32 md:pb-20 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[280px,1fr] gap-8">
          
          {/* Sidebar Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <Card className="bg-[#1a1f2e] border-primary/20 p-6 rounded-2xl">
              {/* Avatar */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary via-secondary to-accent p-[2px] shadow-[0_0_20px_rgba(0,255,255,0.3)]">
                  <div className="w-full h-full rounded-full bg-[#1a1f2e] flex items-center justify-center">
                    <span className="text-2xl">👨‍💻</span>
                  </div>
                </div>
              </div>

              {/* Name */}
              <h1 className="text-xl font-display font-bold text-center mb-2">
                Zarar
              </h1>

              {/* Role Badge */}
              <div className="flex justify-center mb-6">
                <span className="px-4 py-1.5 rounded-md bg-primary/10 text-primary text-xs font-medium border border-primary/20">
                  Web developer
                </span>
              </div>

              <div className="border-t border-white/10 pt-6 space-y-4">
                {/* Email */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#252b3b] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Email</p>
                    <p className="text-sm text-foreground truncate">zarar@yzautomation.com</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#252b3b] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-secondary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Phone</p>
                    <p className="text-sm text-foreground">Available on request</p>
                  </div>
                </div>

                {/* Birthday */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#252b3b] flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-4 h-4 text-accent" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Birthday</p>
                    <p className="text-sm text-foreground">-</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#252b3b] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Location</p>
                    <p className="text-sm text-foreground">Toronto, Canada</p>
                  </div>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex justify-center gap-3 mt-6 pt-6 border-t border-white/10">
                <a
                  href="https://www.instagram.com/zm_.416"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="button-zarar-instagram"
                  className="w-9 h-9 rounded-lg bg-[#252b3b] flex items-center justify-center hover:bg-primary/20 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-primary" />
                </a>
                <a
                  href="mailto:zarar@yzautomation.com"
                  data-testid="button-zarar-email"
                  className="w-9 h-9 rounded-lg bg-[#252b3b] flex items-center justify-center hover:bg-secondary/20 transition-colors"
                >
                  <Mail className="w-4 h-4 text-secondary" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-[#252b3b] flex items-center justify-center hover:bg-accent/20 transition-colors"
                >
                  <Github className="w-4 h-4 text-accent" />
                </a>
              </div>
            </Card>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {/* Header with Nav */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <h2 className="text-3xl font-display font-bold">Portfolio</h2>
              
              {/* Category Tabs */}
              <nav className="flex flex-wrap gap-1 sm:gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    data-testid={`tab-category-${cat.toLowerCase().replace(' ', '-')}`}
                    className={`px-3 py-1.5 text-sm font-medium transition-all rounded-lg ${
                      activeCategory === cat
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </nav>
            </div>

            {/* Portfolio Grid */}
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProjects.map((project, i) => (
                <motion.a
                  key={project.isStatic ? project.id : `db-${project.id}`}
                  href={project.url || (project as any).videoUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="block group"
                  data-testid={`card-zarar-project-${i}`}
                >
                  <Card className="bg-[#1a1f2e] border-primary/10 hover:border-primary/30 transition-all overflow-hidden rounded-xl">
                    <div className="aspect-[4/3] overflow-hidden relative">
                      {project.image ? (
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
                          <Globe className="w-10 h-10 text-primary/20" />
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] text-primary font-medium uppercase tracking-wider mb-1">{project.category}</p>
                      <h3 className="text-base font-display font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
                    </div>
                  </Card>
                </motion.a>
              ))}
              
              {filteredProjects.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <p className="text-muted-foreground">No projects in this category yet.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
