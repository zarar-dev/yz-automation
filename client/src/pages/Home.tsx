import { motion, useInView, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Cpu, MessageSquare, Zap, Rocket, LayoutDashboard, Play } from "lucide-react";
import { useRef, useEffect, useState, useContext } from "react";
import { InstagramContext, ReduceMotionContext } from "@/App";

const noAnimation = {
  initial: { opacity: 1, y: 0, x: 0, scale: 1 },
  animate: { opacity: 1, y: 0, x: 0, scale: 1 },
  whileInView: { opacity: 1, y: 0, x: 0, scale: 1 },
  transition: { duration: 0 },
  viewport: { once: true },
};

const lightAnimation = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  whileInView: { opacity: 1 },
  transition: { duration: 0.3 },
  viewport: { once: true },
};

function AnimatedCounter({ end, duration = 2, suffix = "" }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const startTime = performance.now();
    const durationMs = duration * 1000;
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

function ConversationCard({ intent, action, score, delay, reduceMotion }: { intent: string; action: string; score: string; delay: number; reduceMotion?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: reduceMotion ? 0 : delay * 0.5, duration: reduceMotion ? 0.2 : 0.4 }}
      className="p-6 rounded-2xl bg-card border border-primary/20 hover:border-primary/50 transition-colors"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-primary" />
        </div>
        <p className="text-sm text-muted-foreground italic flex-1">"{intent}"</p>
      </div>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs uppercase tracking-wider text-primary font-bold">Action</span>
        <span className="text-sm">{action}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs uppercase tracking-wider text-accent font-bold">Result</span>
        <span className="text-sm font-semibold text-accent">{score}</span>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const isInstagram = useContext(InstagramContext);
  const reduceMotion = useContext(ReduceMotionContext);
  const anim = isInstagram ? noAnimation : reduceMotion ? lightAnimation : null;
  
  // Mouse tracking for interactive orb
  const orbRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [35, -35]), { stiffness: 150, damping: 15 });
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-35, 35]), { stiffness: 150, damping: 15 });
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!orbRef.current || reduceMotion) return;
    const rect = orbRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
          {!reduceMotion && (
            <>
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-xl opacity-30" />
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-xl opacity-30" />
            </>
          )}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              {...(anim || { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: "easeOut" } })}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium text-primary">AI-Powered Automation Agency</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-8 tracking-tighter">
                Your 24/7 <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent drop-shadow-[0_0_20px_rgba(0,255,255,0.3)]">AI Sales Team.</span>
              </h1>
              <p className="md:text-2xl text-muted-foreground mb-12 max-w-2xl text-[19px]">
                Never miss a lead again. Our AI voice agents answer calls, qualify prospects, and book appointments while you focus on closing deals.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                  <Button size="lg" className="text-lg px-10 h-16 font-display rounded-full bg-primary text-primary-foreground shadow-[0_0_30px_rgba(0,255,255,0.3)] hover:shadow-[0_0_50px_rgba(0,255,255,0.5)] transition-shadow duration-300" asChild>
                    <a href="/services">
                      Get Started <ArrowRight className="ml-2 w-5 h-5" />
                    </a>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                  <Button size="lg" variant="outline" className="text-lg px-10 h-16 font-display rounded-full border-primary/30 hover:bg-primary/10 hover:border-primary transition-all duration-300" asChild>
                    <a href="#demo">
                      <Play className="mr-2 w-5 h-5" /> Watch Demo
                    </a>
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Visual Element - AI Agent Visualization */}
            <motion.div
              {...(anim || { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.7, delay: 0.2 } })}
              className="hidden lg:block relative"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
            >
              <div ref={orbRef} className="relative w-full aspect-square max-w-lg mx-auto" style={{ perspective: 1000 }}>
                {/* Outer glow ring */}
                <motion.div 
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 blur-2xl"
                  style={{ rotateX, rotateY }}
                />
                
                {/* Main orb */}
                <motion.div 
                  className="absolute inset-8 rounded-full bg-gradient-to-br from-primary/30 via-card to-secondary/30 border border-primary/30 backdrop-blur-sm cursor-pointer"
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Bot className="w-20 h-20 text-primary mx-auto mb-4" />
                      <p className="text-lg font-display font-bold text-primary">AI Agent</p>
                      <p className="text-sm text-muted-foreground">Always Online</p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating stats cards */}
                <motion.div 
                  {...(anim || { initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.5 } })}
                  className="absolute -left-4 top-1/4 bg-card/90 backdrop-blur border border-primary/30 rounded-xl p-4 shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-primary">98%</p>
                      <p className="text-xs text-muted-foreground">Response Rate</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  {...(anim || { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.7 } })}
                  className="absolute -right-4 top-1/2 bg-card/90 backdrop-blur border border-secondary/30 rounded-xl p-4 shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-secondary">24/7</p>
                      <p className="text-xs text-muted-foreground">Availability</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  {...(anim || { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.9 } })}
                  className="absolute left-1/4 -bottom-4 bg-card/90 backdrop-blur border border-accent/30 rounded-xl p-4 shadow-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                      <Rocket className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-accent">3x</p>
                      <p className="text-xs text-muted-foreground">More Leads</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Demo Video Section */}
      <section id="demo" className="py-24 border-t border-primary/10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-bold mb-4"
            >
              Watch the <span className="text-primary">Demo</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg"
            >
              See how our AI handles real customer calls in real-time.
            </motion.p>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="aspect-video rounded-2xl bg-card border border-primary/20 flex items-center justify-center relative overflow-hidden group cursor-pointer hover:border-primary/50 transition-all">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
              <div className="relative z-10 text-center">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/30 group-hover:scale-110 transition-all">
                  <Play className="w-8 h-8 text-primary ml-1" />
                </div>
                <p className="text-muted-foreground">Click to play demo video</p>
                <p className="text-xs text-muted-foreground/60 mt-2">Video coming soon</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-20 border-t border-primary/10">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: 10000, suffix: "+", label: "Calls Handled" },
              { value: 500, suffix: "+", label: "Leads Captured" },
              { value: 98, suffix: "%", label: "Response Rate" },
              { value: 24, suffix: "/7", label: "Availability" },
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-6xl font-display font-bold text-primary mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trusted By - Scrolling Logos */}
      <section className="py-12 border-t border-primary/10 overflow-hidden">
        <div className="container mx-auto px-4 mb-8">
          <p className="text-center text-sm text-muted-foreground uppercase tracking-widest">Trusted by Growing Brands</p>
        </div>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
          <motion.div 
            className="flex gap-12 items-center"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex gap-12 items-center shrink-0">
                {["Elite Stitchez", "TechFlow", "StartupX", "InnovateCo", "Digital First", "CloudNine", "ScaleUp", "FutureTech"].map((brand, i) => (
                  <div 
                    key={`${setIndex}-${i}`}
                    className="text-xl md:text-2xl font-display font-bold text-muted-foreground/40 hover:text-primary/60 transition-colors whitespace-nowrap"
                  >
                    {brand}
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>
      {/* AI Demo Section */}
      <section className="py-24 bg-card/50 border-y border-primary/10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-bold mb-4"
            >
              See Your <span className="text-primary">AI Agent</span> in Action
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg"
            >
              Real conversations. Real results. Every call becomes an opportunity.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                intent: "Hi, I need pricing for your services...",
                action: "Qualified & Sent Quote",
                score: "Hot Lead → Sales Team",
                delay: 0
              },
              {
                intent: "Can you compare your features to competitors?",
                action: "Sent Custom Comparison",
                score: "Meeting Booked",
                delay: 0.1
              },
              {
                intent: "Quick question about AI automation...",
                action: "Instant Product Info",
                score: "Lead Captured at 2AM",
                delay: 0.2
              },
              {
                intent: "Looking for a complete automation solution...",
                action: "Qualified Budget & Timeline",
                score: "Sales-Ready Lead",
                delay: 0.3
              }
            ].map((card, i) => (
              <ConversationCard
                key={i}
                intent={card.intent}
                action={card.action}
                score={card.score}
                delay={card.delay}
                reduceMotion={reduceMotion}
              />
            ))}
          </div>
        </div>
      </section>
      {/* Services Grid - Numbered Cards */}
      <section className="py-24 bg-background relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm text-primary uppercase tracking-widest mb-4"
            >
              What We Do
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-bold mb-4"
            >
              Services Built for <span className="text-primary">Growth</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg"
            >
              From AI automation to web development, we offer comprehensive digital solutions tailored to your business needs.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                num: "01",
                title: "AI Voice Agents",
                desc: "Natural conversations that handle objections, answer questions, and book appointments around the clock.",
                features: ["24/7 Availability", "Lead Qualification", "Appointment Booking"]
              },
              {
                num: "02",
                title: "Custom Web Development",
                desc: "High-performance websites and web applications built with cutting-edge technologies. Fast, secure, and scalable.",
                features: ["React & Next.js", "Responsive Design", "Performance Optimized"]
              },
              {
                num: "03",
                title: "SaaS Promo Videos",
                desc: "Cinematic product trailers and promotional content that make your software look like a billion-dollar company.",
                features: ["Motion Graphics", "Brand Videos", "Social Media Ads"]
              },
              {
                num: "04",
                title: "Workflow Automation",
                desc: "Eliminate repetitive tasks with robust automated workflows. Seamlessly integrate with your existing tools.",
                features: ["CRM Integration", "Email Automation", "Custom Workflows"]
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, scale: 1.02 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group p-8 rounded-2xl bg-card border border-primary/10 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,255,0.15)] relative overflow-hidden cursor-pointer"
              >
                <div className="absolute -top-4 -left-2 text-8xl font-display font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                  {service.num}
                </div>
                <div className="relative z-10 pt-8">
                  <h3 className="text-2xl font-bold mb-4 font-display group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{service.desc}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.a 
              href="/services" 
              className="text-primary hover:text-primary/80 font-medium inline-flex items-center gap-2 transition-colors"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>
        </div>
      </section>
      {/* How It Works - Process Section */}
      <section className="py-24 border-t border-primary/10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm text-primary uppercase tracking-widest mb-4"
            >
              How We Work
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-bold mb-4"
            >
              Our <span className="text-primary">Process</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg"
            >
              From discovery to launch, we follow a proven process to deliver exceptional results.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Discover", desc: "We dive deep into your goals, audience, and challenges to shape the right strategy." },
              { step: "2", title: "Design", desc: "We create stunning visuals and user experiences that align with your brand." },
              { step: "3", title: "Develop", desc: "We build your solution using modern technologies for performance and scalability." },
              { step: "4", title: "Launch", desc: "We deploy, test, and provide ongoing support to ensure your success." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative group"
              >
                <div className="p-6 rounded-2xl bg-card border border-primary/10 hover:border-primary/30 transition-all h-full">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                    <span className="text-xl font-display font-bold text-primary">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/20" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-background to-secondary/5" />
        
        {/* Animated gradient blobs */}
        <motion.div 
          className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl"
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-secondary/15 rounded-full blur-3xl"
          animate={{ 
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-0 left-1/2 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl"
          animate={{ 
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Ready to <span className="text-primary">Automate</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-10">
              Stop missing leads. Start converting more customers with AI that works while you sleep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                <Button size="lg" className="text-lg px-12 h-16 font-display rounded-full bg-primary text-primary-foreground shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:shadow-[0_0_60px_rgba(0,255,255,0.6)] transition-shadow duration-300" asChild>
                  <a href="/services">
                    Get Started Today <ArrowRight className="ml-2" />
                  </a>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                <Button size="lg" variant="outline" className="text-lg px-12 h-16 font-display rounded-full border-primary/30 hover:bg-primary/10 hover:border-primary transition-all duration-300" asChild>
                  <a href="/portfolio">
                    View Our Work
                  </a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
