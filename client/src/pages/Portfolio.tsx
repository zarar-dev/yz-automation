import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Rocket, Video, Globe, Bot } from "lucide-react";

export default function Portfolio() {
  const categories = [
    { icon: <Video className="w-8 h-8" />, title: "Video Production", desc: "SaaS promos, product demos, and cinematic trailers" },
    { icon: <Globe className="w-8 h-8" />, title: "Web Development", desc: "Custom websites and web applications" },
    { icon: <Bot className="w-8 h-8" />, title: "AI Automation", desc: "Voice agents, chatbots, and workflow automation" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Portfolio</h1>
          <p className="text-xl text-muted-foreground">
            A showcase of our work across video production, web development, and AI automation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center py-20"
        >
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Clock className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-display font-bold mb-4">Coming Soon</h2>
            <p className="text-muted-foreground mb-8">
              We're currently curating our best work to showcase here. Check back soon to see our latest projects.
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
