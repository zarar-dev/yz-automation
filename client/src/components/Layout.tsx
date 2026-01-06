import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Instagram, Mail, Home, Briefcase, FileText, FolderOpen, MessageCircle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import logoImg from "@assets/image_1766816657278.png";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/services", label: "Services", icon: Briefcase },
  { href: "/quote", label: "Quote", icon: FileText },
  { href: "/portfolio", label: "Portfolio", icon: FolderOpen },
  { href: "/contact", label: "Contact", icon: MessageCircle },
];

export function Navbar() {
  const [location] = useLocation();
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });
  const [mobilePillStyle, setMobilePillStyle] = useState({ left: 0, width: 0 });
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileLinkRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const activeIndex = navLinks.findIndex(link => link.href === location);
    
    // Desktop pill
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
    
    // Mobile pill
    const mobileActiveLink = mobileLinkRefs.current[activeIndex];
    const mobileNav = mobileNavRef.current;
    if (mobileActiveLink && mobileNav) {
      const navRect = mobileNav.getBoundingClientRect();
      const linkRect = mobileActiveLink.getBoundingClientRect();
      setMobilePillStyle({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
      });
    }
  }, [location]);

  return (
    <>
      {/* Top Header - Desktop only */}
      <nav 
        className="hidden md:block fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out border-b"
        style={{
          backgroundColor: scrolled ? 'rgba(10, 10, 10, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderColor: scrolled ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
        }}
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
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

          {/* Centered Nav - Pill Style */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-4">
            <div 
              ref={navRef}
              className="relative flex items-center bg-white/5 rounded-full p-1 border border-white/10"
            >
              {/* Sliding pill indicator */}
              <div
                className="absolute h-[calc(100%-8px)] bg-primary/20 border border-primary/40 rounded-full transition-all duration-300 ease-out"
                style={{
                  left: pillStyle.left,
                  width: pillStyle.width,
                }}
              />
              
              {navLinks.map((link, i) => (
                <Link key={link.href} href={link.href}>
                  <div
                    ref={el => { linkRefs.current[i] = el; }}
                    className={cn(
                      "relative z-10 px-4 py-2 text-sm font-medium transition-colors cursor-pointer rounded-full",
                      location === link.href ? "text-primary" : "text-muted-foreground hover:text-white"
                    )}
                  >
                    {link.label}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Admin link on right */}
          <Link href="/admin">
            <div className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer px-3">
              Admin
            </div>
          </Link>
        </div>
      </nav>

      {/* Mobile Bottom Nav - Floating Pill with Slider */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div 
          ref={mobileNavRef}
          className="relative flex items-center gap-1 bg-background/90 backdrop-blur-xl rounded-full px-2 py-2 border border-white/10 shadow-[0_0_30px_rgba(0,255,255,0.15)]"
        >
          {/* Sliding indicator */}
          <div
            className="absolute h-12 bg-primary/20 border border-primary/40 rounded-full transition-all duration-300 ease-out shadow-[0_0_15px_rgba(0,255,255,0.3)]"
            style={{
              left: mobilePillStyle.left,
              width: mobilePillStyle.width,
            }}
          />
          
          {navLinks.map((link, i) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href}>
                <div
                  ref={el => { mobileLinkRefs.current[i] = el; }}
                  className={cn(
                    "relative z-10 flex flex-col items-center justify-center w-14 h-12 rounded-full transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[9px] mt-0.5 font-medium">{link.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background py-8 mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <img 
              src={logoImg} 
              alt="YZ Automation" 
              className="h-8 w-8 object-contain drop-shadow-[0_0_8px_rgba(0,255,255,0.5)]"
            />
            <span className="font-display font-bold text-lg tracking-wide uppercase">
              <span className="text-primary">YZ</span>
              <span className="text-white/90 ml-1">Automation</span>
            </span>
          </a>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <a href="/services" className="hover:text-primary transition-colors">Services</a>
            <a href="/portfolio" className="hover:text-primary transition-colors">Portfolio</a>
            <a href="/quote" className="hover:text-primary transition-colors">Quote</a>
            <a href="/contact" className="hover:text-primary transition-colors">Contact</a>
          </nav>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a 
              href="https://www.instagram.com/yz_automation" 
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="link-instagram"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="mailto:contact@yzautomation.com" 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-muted-foreground">
          © 2025 YZ Automation. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
