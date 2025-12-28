import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Instagram, Mail } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import logoImg from "@assets/image_1766816657278.png";

export function Navbar() {
  const [location] = useLocation();
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLDivElement | null)[]>([]);

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/quote", label: "Quote" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    const activeIndex = links.findIndex(link => link.href === location);
    const activeLink = linkRefs.current[activeIndex];
    const nav = navRef.current;
    
    if (activeLink && nav) {
      const navRect = nav.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      setPillStyle({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
      });
    }
  }, [location]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer group transition-all duration-300 hover:opacity-90">
            <div className="relative">
              <img 
                src={logoImg} 
                alt="YZ Automation" 
                className="h-11 w-auto drop-shadow-[0_0_8px_rgba(0,255,255,0.5)] group-hover:drop-shadow-[0_0_12px_rgba(0,255,255,0.7)] transition-all duration-300"
              />
            </div>
            <span className="font-display font-bold text-xl tracking-wide uppercase">
              <span className="text-primary drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]">YZ</span>
              <span className="text-white/90 ml-1">Automation</span>
            </span>
          </div>
        </Link>

        {/* Nav - Pill Style (all screen sizes) */}
        <div className="flex items-center gap-2 md:gap-4">
          <div 
            ref={navRef}
            className="relative flex items-center bg-white/5 rounded-full p-0.5 md:p-1 border border-white/10 overflow-x-auto no-scrollbar"
          >
            {/* Sliding pill indicator */}
            <div
              className="absolute h-[calc(100%-4px)] md:h-[calc(100%-8px)] bg-primary/20 border border-primary/40 rounded-full transition-all duration-300 ease-out"
              style={{
                left: pillStyle.left,
                width: pillStyle.width,
              }}
            />
            
            {links.map((link, i) => (
              <Link key={link.href} href={link.href}>
                <div
                  ref={el => { linkRefs.current[i] = el; }}
                  className={cn(
                    "relative z-10 px-2 md:px-4 py-1.5 md:py-2 text-[11px] md:text-sm font-medium transition-colors cursor-pointer rounded-full whitespace-nowrap",
                    location === link.href ? "text-primary" : "text-muted-foreground hover:text-white"
                  )}
                >
                  {link.label}
                </div>
              </Link>
            ))}
          </div>
          
          <Link href="/admin">
            <div className="hidden md:block text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer px-3">
              Admin
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background py-12 mt-20">
      <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <a href="/" className="flex items-center gap-3">
            <img 
              src={logoImg} 
              alt="YZ Automation" 
              className="h-10 w-10 object-contain drop-shadow-[0_0_8px_rgba(0,255,255,0.5)]"
            />
            <span className="font-display font-bold text-lg tracking-wide uppercase whitespace-nowrap">
              <span className="text-primary drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]">YZ</span>
              <span className="text-white/90 ml-1">Automation</span>
            </span>
          </a>
          <p className="text-sm text-muted-foreground">
            Building the future of business with intelligent automation and AI agents.
          </p>
        </div>
        
        <div>
          <h3 className="font-display font-bold mb-4">Services</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="/services" className="hover:text-primary">AI Automation</a></li>
            <li><a href="/services" className="hover:text-primary">Web Development</a></li>
            <li><a href="/services" className="hover:text-primary">Video Production</a></li>
            <li><a href="/quote" className="hover:text-primary">Get a Quote</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold mb-4">Team</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="/" className="hover:text-primary">Home</a></li>
            <li><a href="/portfolio" className="hover:text-primary">Portfolio</a></li>
            <li><a href="/zarar" className="hover:text-primary">Zarar</a></li>
            <li><a href="/yusuf" className="hover:text-primary">Yusuf</a></li>
            <li><a href="/contact" className="hover:text-primary">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold mb-4">Connect</h3>
          <div className="space-y-4">
            <a 
              href="https://www.instagram.com/yz_automation" 
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="link-instagram"
              className="flex items-center gap-3 group text-muted-foreground hover:text-primary transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium">@yz_automation</span>
            </a>
            <a 
              href="mailto:zarar@yzautomation.com" 
              className="flex items-center gap-3 group text-muted-foreground hover:text-primary transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium">zarar@yzautomation.com</span>
            </a>
            <a 
              href="mailto:yusuf@yzautomation.com" 
              className="flex items-center gap-3 group text-muted-foreground hover:text-primary transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium">yusuf@yzautomation.com</span>
            </a>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 pt-8 border-t border-white/5 text-center text-sm text-muted-foreground">
        © 2025 YZ Automation. All rights reserved.
      </div>
    </footer>
  );
}
