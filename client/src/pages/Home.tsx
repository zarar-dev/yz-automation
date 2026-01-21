import { motion, useInView, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, MessageSquare, Zap, Rocket, Play, Sparkles, Shield, Clock, TrendingUp } from "lucide-react";
import { useRef, useEffect, useState, useContext } from "react";
import { InstagramContext, ReduceMotionContext } from "@/App";
import { Particles } from "@/components/Particles";
import { GlowCard, Tilt3DCard } from "@/components/GlowCard";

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

function TypeWriter({ words, className }: { words: string[]; className?: string }) {
  const [currentWord, setCurrentWord] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWord];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(word.substring(0, currentText.length + 1));
        if (currentText === word) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(word.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWord((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWord, words]);

  return (
    <span className={className}>
      {currentText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className="inline-block w-[3px] h-[1em] bg-primary ml-1 align-middle"
      />
    </span>
  );
}

function FloatingOrb({ delay = 0, size = "lg", color = "primary" }: { delay?: number; size?: "sm" | "md" | "lg"; color?: string }) {
  const sizes = { sm: "w-32 h-32", md: "w-64 h-64", lg: "w-96 h-96" };
  const colors: Record<string, string> = {
    primary: "bg-primary/20",
    secondary: "bg-secondary/20",
    accent: "bg-accent/20",
  };

  return (
    <motion.div
      className={`absolute ${sizes[size]} ${colors[color]} rounded-full blur-3xl`}
      animate={{
        x: [0, 100, -50, 0],
        y: [0, -80, 40, 0],
        scale: [1, 1.2, 0.9, 1],
      }}
      transition={{
        duration: 20 + delay * 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

function ConversationCard({ intent, action, score, delay, reduceMotion }: { intent: string; action: string; score: string; delay: number; reduceMotion?: boolean }) {
  return (
    <Tilt3DCard>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: reduceMotion ? 0 : delay * 0.5, duration: reduceMotion ? 0.2 : 0.5 }}
        className="p-6 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-white/10 hover:border-primary/50 transition-all duration-500 h-full group relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center border border-primary/20">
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
        </div>
      </motion.div>
    </Tilt3DCard>
  );
}

function GlowingBorder({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
      <div className="relative">{children}</div>
    </div>
  );
}

export default function Home() {
  const isInstagram = useContext(InstagramContext);
  const reduceMotion = useContext(ReduceMotionContext);
  const anim = isInstagram ? noAnimation : reduceMotion ? lightAnimation : null;
  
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
    <div className="min-h-screen relative">
      {!reduceMotion && <Particles />}
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,255,255,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,0,255,0.08),transparent_50%)]" />
          {!reduceMotion && (
            <>
              <FloatingOrb delay={0} size="lg" color="primary" />
              <FloatingOrb delay={2} size="md" color="secondary" />
              <FloatingOrb delay={4} size="sm" color="accent" />
            </>
          )}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              {...(anim || { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } })}
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 mb-8 backdrop-blur-sm"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">AI-Powered Automation Agency</span>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-8 tracking-tight">
                Your 24/7 <br />
                <span className="relative">
                  <span className="absolute -inset-1 blur-2xl bg-gradient-to-r from-primary/50 via-secondary/50 to-accent/50 opacity-50" />
                  <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent animate-gradient-x">
                    <TypeWriter words={["AI Sales Team.", "Lead Machine.", "Growth Engine.", "Profit Center."]} />
                  </span>
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-xl leading-relaxed">
                Never miss a lead again. Our AI voice agents answer calls, qualify prospects, and book appointments while you focus on closing deals.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                  <GlowingBorder>
                    <Button size="lg" className="text-lg px-10 h-16 font-display rounded-2xl bg-gradient-to-r from-primary to-cyan-400 text-black font-bold shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:shadow-[0_0_60px_rgba(0,255,255,0.6)] transition-all duration-300" asChild>
                      <a href="/services">
                        Get Started <ArrowRight className="ml-2 w-5 h-5" />
                      </a>
                    </Button>
                  </GlowingBorder>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                  <Button size="lg" variant="outline" className="text-lg px-10 h-16 font-display rounded-2xl border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-primary/50 transition-all duration-300" asChild>
                    <a href="#demo">
                      <Play className="mr-2 w-5 h-5" /> Watch Demo
                    </a>
                  </Button>
                </motion.div>
              </div>

              {/* Trust badges */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex items-center gap-6 mt-12 pt-8 border-t border-white/10"
              >
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="text-sm text-muted-foreground">Enterprise Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-secondary" />
                  <span className="text-sm text-muted-foreground">24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-accent" />
                  <span className="text-sm text-muted-foreground">3x More Leads</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Visual Element - Enhanced AI Agent Visualization */}
            <motion.div
              {...(anim || { initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] } })}
              className="hidden lg:block relative"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
            >
              <div ref={orbRef} className="relative w-full aspect-square max-w-lg mx-auto" style={{ perspective: 1200 }}>
                {/* Animated rings */}
                <motion.div 
                  className="absolute inset-0 rounded-full border border-primary/20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                  className="absolute inset-4 rounded-full border border-secondary/20"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                  className="absolute inset-8 rounded-full border border-accent/20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Outer glow */}
                <motion.div 
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 blur-3xl"
                  style={{ rotateX, rotateY }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                
                {/* Main orb */}
                <motion.div 
                  className="absolute inset-12 rounded-full bg-gradient-to-br from-card via-card/80 to-card/60 border border-white/10 backdrop-blur-xl cursor-pointer overflow-hidden"
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  whileHover={{ scale: 1.05 }}
                >
                  {/* Inner glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
                  <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/5 to-transparent" />
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Bot className="w-24 h-24 text-primary mx-auto mb-4 drop-shadow-[0_0_20px_rgba(0,255,255,0.5)]" />
                      </motion.div>
                      <p className="text-xl font-display font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">AI Agent</p>
                      <p className="text-sm text-muted-foreground">Always Online</p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating stats cards - Enhanced with glassmorphism */}
                <motion.div 
                  {...(anim || { initial: { opacity: 0, x: -30 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.6 } })}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-8 top-1/4"
                >
                  <GlowingBorder>
                    <div className="bg-card/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center">
                          <Zap className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-3xl font-bold text-primary">98%</p>
                          <p className="text-xs text-muted-foreground">Response Rate</p>
                        </div>
                      </div>
                    </div>
                  </GlowingBorder>
                </motion.div>

                <motion.div 
                  {...(anim || { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.8 } })}
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -right-8 top-1/2"
                >
                  <GlowingBorder>
                    <div className="bg-card/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/30 to-secondary/10 flex items-center justify-center">
                          <MessageSquare className="w-6 h-6 text-secondary" />
                        </div>
                        <div>
                          <p className="text-3xl font-bold text-secondary">24/7</p>
                          <p className="text-xs text-muted-foreground">Availability</p>
                        </div>
                      </div>
                    </div>
                  </GlowingBorder>
                </motion.div>

                <motion.div 
                  {...(anim || { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay: 1 } })}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute left-1/4 -bottom-4"
                >
                  <GlowingBorder>
                    <div className="bg-card/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/30 to-accent/10 flex items-center justify-center">
                          <Rocket className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <p className="text-3xl font-bold text-accent">3x</p>
                          <p className="text-xs text-muted-foreground">More Leads</p>
                        </div>
                      </div>
                    </div>
                  </GlowingBorder>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
            <motion.div 
              className="w-1.5 h-1.5 rounded-full bg-primary"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Demo Video Section */}
      <section id="demo" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-bold mb-4"
            >
              Watch the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Demo</span>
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
            <GlowingBorder>
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-card to-card/50 backdrop-blur-xl border border-white/10 flex items-center justify-center relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,255,0.1),transparent_70%)]" />
                <div className="relative z-10 text-center">
                  <motion.div 
                    className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center mx-auto mb-4 border border-primary/30"
                    whileHover={{ scale: 1.1 }}
                    animate={{ boxShadow: ["0 0 20px rgba(0,255,255,0.3)", "0 0 40px rgba(0,255,255,0.5)", "0 0 20px rgba(0,255,255,0.3)"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Play className="w-10 h-10 text-primary ml-1" />
                  </motion.div>
                  <p className="text-muted-foreground font-medium">Click to play demo video</p>
                  <p className="text-xs text-muted-foreground/60 mt-2">Video coming soon</p>
                </div>
              </div>
            </GlowingBorder>
          </motion.div>
        </div>
      </section>

      {/* Stats Section - Enhanced */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: 10000, suffix: "+", label: "Calls Handled", gradient: "from-primary to-cyan-300" },
              { value: 500, suffix: "+", label: "Leads Captured", gradient: "from-secondary to-pink-300" },
              { value: 98, suffix: "%", label: "Response Rate", gradient: "from-accent to-lime-300" },
              { value: 24, suffix: "/7", label: "Availability", gradient: "from-primary to-cyan-300" },
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <Tilt3DCard>
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-white/10 group-hover:border-primary/30 transition-all duration-500">
                    <div className={`text-5xl md:text-6xl font-display font-bold mb-2 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-muted-foreground font-medium">{stat.label}</p>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trusted By - Enhanced Scrolling Logos */}
      <section className="py-16 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/30 to-transparent" />
        <div className="container mx-auto px-4 mb-8 relative z-10">
          <p className="text-center text-sm text-muted-foreground uppercase tracking-[0.3em]">Trusted by Growing Brands</p>
        </div>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-background via-background/80 to-transparent z-10" />
          <motion.div 
            className="flex gap-16 items-center"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex gap-16 items-center shrink-0">
                {["Elite Stitchez", "TechFlow", "StartupX", "InnovateCo", "Digital First", "CloudNine", "ScaleUp", "FutureTech"].map((brand, i) => (
                  <div 
                    key={`${setIndex}-${i}`}
                    className="text-2xl md:text-3xl font-display font-bold text-muted-foreground/30 hover:text-primary/60 transition-all duration-500 whitespace-nowrap hover:scale-110"
                  >
                    {brand}
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* AI Demo Section - Enhanced */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card/50 via-card/30 to-card/50" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-bold mb-4"
            >
              See Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">AI Agent</span> in Action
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
              { intent: "Hi, I need pricing for your services...", action: "Qualified & Sent Quote", score: "Hot Lead → Sales Team", delay: 0 },
              { intent: "Can you compare your features to competitors?", action: "Sent Custom Comparison", score: "Meeting Booked", delay: 0.1 },
              { intent: "Quick question about AI automation...", action: "Instant Product Info", score: "Lead Captured at 2AM", delay: 0.2 },
              { intent: "Looking for a complete automation solution...", action: "Qualified Budget & Timeline", score: "Sales-Ready Lead", delay: 0.3 }
            ].map((card, i) => (
              <ConversationCard key={i} intent={card.intent} action={card.action} score={card.score} delay={card.delay} reduceMotion={reduceMotion} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid - Enhanced with 3D cards */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,255,0.05),transparent_70%)]" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm text-primary uppercase tracking-[0.3em] mb-4"
            >
              What We Do
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-bold mb-4"
            >
              Services Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Growth</span>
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
              { num: "01", title: "AI Voice Agents", desc: "Natural conversations that handle objections, answer questions, and book appointments around the clock.", features: ["24/7 Availability", "Lead Qualification", "Appointment Booking"], color: "primary" },
              { num: "02", title: "Custom Web Development", desc: "High-performance websites and web applications built with cutting-edge technologies. Fast, secure, and scalable.", features: ["React & Next.js", "Responsive Design", "Performance Optimized"], color: "secondary" },
              { num: "03", title: "SaaS Promo Videos", desc: "Cinematic product trailers and promotional content that make your software look like a billion-dollar company.", features: ["Motion Graphics", "Brand Videos", "Social Media Ads"], color: "accent" },
              { num: "04", title: "Workflow Automation", desc: "Eliminate repetitive tasks with robust automated workflows. Seamlessly integrate with your existing tools.", features: ["CRM Integration", "Email Automation", "Custom Workflows"], color: "primary" }
            ].map((service, i) => (
              <Tilt3DCard key={i}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-8 rounded-3xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-white/10 hover:border-primary/50 transition-all duration-500 relative overflow-hidden h-full"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute -top-2 -left-2 text-[120px] font-display font-bold text-white/[0.03] group-hover:text-primary/10 transition-colors duration-500 pointer-events-none">
                    {service.num}
                  </div>
                  
                  <div className="relative z-10 pt-6">
                    <h3 className="text-2xl font-bold mb-4 font-display group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{service.desc}</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, j) => (
                        <li key={j} className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors">
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </Tilt3DCard>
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
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors group"
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              View All Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* How It Works - Enhanced Process Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm text-primary uppercase tracking-[0.3em] mb-4"
            >
              How We Work
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-bold mb-4"
            >
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Process</span>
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

          <div className="grid md:grid-cols-4 gap-6 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 -translate-y-1/2 z-0" />
            
            {[
              { step: "1", title: "Discover", desc: "We dive deep into your goals, audience, and challenges to shape the right strategy." },
              { step: "2", title: "Design", desc: "We create stunning visuals and user experiences that align with your brand." },
              { step: "3", title: "Develop", desc: "We build your solution using modern technologies for performance and scalability." },
              { step: "4", title: "Launch", desc: "We deploy, test, and provide ongoing support to ensure your success." },
            ].map((item, i) => (
              <Tilt3DCard key={i}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="relative group h-full"
                >
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl border border-white/10 hover:border-primary/30 transition-all h-full relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform border border-primary/20">
                      <span className="text-2xl font-display font-bold text-primary">{item.step}</span>
                    </div>
                    <h3 className="text-xl font-display font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-background to-secondary/10" />
          <motion.div 
            className="absolute top-1/2 left-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[100px]"
            animate={{ x: [0, 100, 0], y: [0, -50, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-secondary/15 rounded-full blur-[100px]"
            animate={{ x: [0, -80, 0], y: [0, 60, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute bottom-0 left-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px]"
            animate={{ x: [0, 60, 0], y: [0, -40, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-7xl font-display font-bold mb-8">
              Ready to{" "}
              <span className="relative">
                <span className="absolute -inset-2 blur-2xl bg-gradient-to-r from-primary/50 via-secondary/50 to-accent/50 opacity-50" />
                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">Automate</span>
              </span>
              ?
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Stop missing leads. Start converting more customers with AI that works while you sleep.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                <GlowingBorder>
                  <Button size="lg" className="text-lg px-12 h-16 font-display rounded-2xl bg-gradient-to-r from-primary to-cyan-400 text-black font-bold shadow-[0_0_50px_rgba(0,255,255,0.5)] hover:shadow-[0_0_80px_rgba(0,255,255,0.7)] transition-all duration-300" asChild>
                    <a href="/services">
                      Get Started Today <ArrowRight className="ml-2" />
                    </a>
                  </Button>
                </GlowingBorder>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                <Button size="lg" variant="outline" className="text-lg px-12 h-16 font-display rounded-2xl border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-primary/50 transition-all duration-300" asChild>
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
