import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Portfolio from "@/pages/Portfolio";
import ZararPortfolio from "@/pages/ZararPortfolio";
import YusufPortfolio from "@/pages/YusufPortfolio";
import Admin from "@/pages/Admin";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";
import Quote from "@/pages/Quote";
import { Link, useLocation } from "wouter";
import { useEffect, createContext, useContext } from "react";
import { Navbar, Footer } from "@/components/Layout";
import { useVisitorTracking } from "@/hooks/useVisitorTracking";
import { isInstagramBrowser, shouldReduceMotion } from "@/lib/instagramCompat";

export const InstagramContext = createContext(false);
export const ReduceMotionContext = createContext(false);

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function Router() {
  const [location] = useLocation();
  const isAdmin = location.startsWith("/admin");

  return (
    <>
      <ScrollToTop />
      {!isAdmin && <Navbar />}
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={Services} />
        <Route path="/portfolio" component={Portfolio} />
        <Route path="/zarar" component={ZararPortfolio} />
        <Route path="/yusuf" component={YusufPortfolio} />
        <Route path="/contact" component={Contact} />
        <Route path="/quote" component={Quote} />
        <Route path="/admin" component={Admin} />
        <Route component={NotFound} />
      </Switch>
      {!isAdmin && <Footer />}
    </>
  );
}

function App() {
  useVisitorTracking();
  const isInsta = isInstagramBrowser();
  const reduceMotion = shouldReduceMotion();
  
  return (
    <InstagramContext.Provider value={isInsta}>
      <ReduceMotionContext.Provider value={reduceMotion}>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </QueryClientProvider>
      </ReduceMotionContext.Provider>
    </InstagramContext.Provider>
  );
}

export default App;
