import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Clock, Video, Globe, Bot, ExternalLink, Play, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import eliteStitchezImg from "@assets/image_1766814737091.png";
import eliteStitchezVideo from "@assets/elite_stitchez_video_1_1766815865009.MP4";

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
  createdAt: string;
}

export default function Portfolio() {
  const { data: dbPortfolioItems = [], isLoading } = useQuery<PortfolioItem[]>({
    queryKey: ["/api/portfolio"],
  });

  const dbVideoProjects = dbPortfolioItems.filter(item => item.type === 'video');
  const dbWebProjects = dbPortfolioItems.filter(item => item.type === 'web');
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
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-lime-400">Portfolio</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            A showcase of our work across video production, web development, and AI automation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {businessCategories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.1 }}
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

          <h2 className="text-2xl font-display font-bold mb-6">Video Production</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {videoProjects.map((project, i) => (
              <motion.div
                key={`static-video-${i}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                className="group"
                data-testid={`card-video-project-${i}`}
              >
                <Card className="h-full bg-card border-white/10 hover:border-primary/30 transition-all overflow-hidden">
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
                      <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                      <Play className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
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
            {dbVideoProjects.map((project, i) => (
              <motion.div
                key={`db-video-${project.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.3 + (videoProjects.length + i) * 0.1, duration: 0.6 }}
                className="group"
                data-testid={`card-db-video-project-${project.id}`}
              >
                <Card className="h-full bg-card border-white/10 hover:border-primary/30 transition-all overflow-hidden">
                  <div className="aspect-video overflow-hidden relative bg-black">
                    {project.videoUrl ? (
                      <video 
                        src={project.videoUrl}
                        className="w-full h-full object-contain"
                        controls
                        playsInline
                        preload="auto"
                        muted
                      />
                    ) : project.imageUrl ? (
                      <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-primary/10">
                        <Video className="w-12 h-12 text-primary/50" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                      <Play className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags?.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <h2 className="text-2xl font-display font-bold mb-6">Web Development</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {businessProjects.map((project, i) => (
              <motion.a
                key={`static-web-${i}`}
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
                <Card className="h-full bg-card border-white/10 hover:border-primary/30 transition-all overflow-hidden">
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
            {dbWebProjects.map((project, i) => (
              <motion.a
                key={`db-web-${project.id}`}
                href={project.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: 0.4 + (businessProjects.length + i) * 0.1, duration: 0.6 }}
                className="block group"
                data-testid={`card-db-web-project-${project.id}`}
              >
                <Card className="h-full bg-card border-white/10 hover:border-primary/30 transition-all overflow-hidden">
                  <div className="h-48 overflow-hidden relative">
                    {project.imageUrl ? (
                      <img 
                        src={project.imageUrl} 
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-primary/10">
                        <Globe className="w-12 h-12 text-primary/50" />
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
