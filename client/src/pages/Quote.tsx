import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ChevronDown, ChevronRight, Check, Sparkles, Zap, Globe, Video, Bot, Phone, Clock } from "lucide-react";
import { useMutation } from "@tanstack/react-query";

const services = [
  { id: "voice-agents", name: "AI Voice Agents", icon: Phone, desc: "Automated phone calls & customer support", price: "Starting at $500/mo" },
  { id: "lead-automation", name: "Lead Automation", icon: Zap, desc: "Capture & nurture leads automatically", price: "Starting at $300/mo" },
  { id: "web-development", name: "Web Development", icon: Globe, desc: "Custom websites & web applications", price: "Starting at $2,000" },
  { id: "video-production", name: "SaaS Promo Videos", icon: Video, desc: "Professional promotional videos", price: "Starting at $1,500" },
  { id: "custom-automation", name: "Custom Automation", icon: Bot, desc: "Tailored automation solutions", price: "Custom pricing" },
];

interface QuoteForm {
  name: string;
  email: string;
  businessName: string;
  services: string[];
  budget: string;
  timeline: string;
  details: string;
}

export default function Quote() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<QuoteForm>({
    name: "",
    email: "",
    businessName: "",
    services: [],
    budget: "",
    timeline: "",
    details: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const sendQuote = useMutation({
    mutationFn: async (data: QuoteForm) => {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Failed to submit quote request");
      return res.json();
    },
    onSuccess: () => setSubmitted(true)
  });

  const toggleService = (id: string) => {
    setForm(prev => ({
      ...prev,
      services: prev.services.includes(id) 
        ? prev.services.filter(s => s !== id)
        : [...prev.services, id]
    }));
  };

  const canProceed = () => {
    if (step === 1) return form.services.length > 0;
    if (step === 2) return form.name && form.email && form.businessName;
    if (step === 3) return form.budget;
    if (step === 4) return form.timeline;
    return true;
  };

  const nextStep = () => {
    setStep(step + 1);
    window.scrollTo(0, 0);
  };

  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = () => {
    sendQuote.mutate(form);
    window.scrollTo(0, 0);
  };

  const getEstimate = () => {
    let min = 0;
    let max = 0;

    form.services.forEach(s => {
      const service = services.find(sv => sv.id === s);
      if (service) {
        if (s === 'voice-agents') { min += 500; max += 1500; }
        if (s === 'lead-automation') { min += 300; max += 800; }
        if (s === 'web-development') { min += 2000; max += 5000; }
        if (s === 'video-production') { min += 1500; max += 3500; }
        if (s === 'custom-automation') { min += 1000; max += 3000; }
      }
    });

    // Timeline adjustment
    if (form.timeline === 'asap') { min *= 1.2; max *= 1.3; }
    if (form.timeline === '1-month') { min *= 1.1; max *= 1.1; }

    return { min: Math.round(min), max: Math.round(max) };
  };

  if (submitted) {
    const estimate = getEstimate();
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-xl mx-auto px-4"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.1 }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-primary via-secondary to-accent mx-auto mb-8 flex items-center justify-center shadow-lg shadow-primary/25"
          >
            <Sparkles className="w-12 h-12 text-white" />
          </motion.div>
          <h2 className="text-3xl font-display font-bold mb-4">Quote Request Received!</h2>
          
          <div className="p-8 rounded-3xl bg-primary/10 border border-primary/20 mb-8">
            <p className="text-sm uppercase tracking-widest text-primary font-bold mb-2">Estimated Investment Range</p>
            <div className="text-4xl md:text-5xl font-display font-bold mb-4">
              ${estimate.min.toLocaleString()} - ${estimate.max.toLocaleString()}
            </div>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto">
              *This is an automated estimate based on your selections. We'll follow up within 24 hours with a precise proposal.
            </p>
          </div>

          <p className="text-muted-foreground mb-8">
            Thank you for your interest! We've received your details and our team is already reviewing them.
          </p>
          <Button size="lg" className="rounded-full px-12" onClick={() => window.location.href = "/"}>
            Back to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Get Your Custom Quote
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent drop-shadow-[0_0_15px_rgba(0,255,255,0.3)]">Amazing</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Tell us about your project and we'll create a custom quote for you.
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`h-2 rounded-full transition-all duration-300 ${
                s <= step ? "bg-primary w-10" : "bg-white/10 w-6"
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="text-2xl font-display font-bold mb-6 text-center">What services are you interested in?</h2>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {services.map((service) => {
                  const Icon = service.icon;
                  const isSelected = form.services.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      data-testid={`service-${service.id}`}
                      className={`text-left p-6 rounded-xl border transition-all ${
                        isSelected 
                          ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(0,255,255,0.15)]" 
                          : "border-white/10 bg-white/5 hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg ${isSelected ? "bg-primary/20 text-primary" : "bg-white/10 text-muted-foreground"}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-display font-bold">{service.name}</h3>
                            {isSelected && <Check className="w-5 h-5 text-primary" />}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{service.desc}</p>
                          <p className="text-xs text-primary mt-2">{service.price}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-display font-bold mb-6 text-center">Tell us about yourself</h2>
              <Card className="p-6 bg-card border-white/10">
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Your Name</Label>
                      <Input
                        data-testid="input-quote-name"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input
                        type="email"
                        data-testid="input-quote-email"
                        placeholder="john@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Business Name</Label>
                    <Input
                      data-testid="input-quote-business"
                      placeholder="Your Company Inc."
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    />
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-display font-bold mb-6 text-center">What's your budget range?</h2>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {[
                  { id: "under-1k", label: "Under $1,000", desc: "Small projects & quick fixes" },
                  { id: "1k-5k", label: "$1,000 - $5,000", desc: "Standard projects" },
                  { id: "5k-15k", label: "$5,000 - $15,000", desc: "Comprehensive solutions" },
                  { id: "15k-plus", label: "$15,000+", desc: "Enterprise & custom builds" },
                ].map((budget) => (
                  <button
                    key={budget.id}
                    onClick={() => setForm({ ...form, budget: budget.id })}
                    data-testid={`budget-${budget.id}`}
                    className={`text-left p-6 rounded-xl border transition-all ${
                      form.budget === budget.id
                        ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(0,255,255,0.15)]"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-display font-bold">{budget.label}</h3>
                        <p className="text-sm text-muted-foreground">{budget.desc}</p>
                      </div>
                      {form.budget === budget.id && <Check className="w-5 h-5 text-primary" />}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-display font-bold mb-6 text-center">When do you need this completed?</h2>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {[
                  { id: "asap", label: "ASAP", desc: "Within 1-2 weeks", icon: "🚀" },
                  { id: "1-month", label: "Within 1 Month", desc: "Standard timeline", icon: "📅" },
                  { id: "2-3-months", label: "2-3 Months", desc: "Flexible timeline", icon: "⏳" },
                  { id: "flexible", label: "Flexible", desc: "No rush, quality first", icon: "✨" },
                ].map((timeline) => (
                  <button
                    key={timeline.id}
                    onClick={() => setForm({ ...form, timeline: timeline.id })}
                    data-testid={`timeline-${timeline.id}`}
                    className={`text-left p-6 rounded-xl border transition-all ${
                      form.timeline === timeline.id
                        ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(0,255,255,0.15)]"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{timeline.icon}</span>
                        <div>
                          <h3 className="font-display font-bold">{timeline.label}</h3>
                          <p className="text-sm text-muted-foreground">{timeline.desc}</p>
                        </div>
                      </div>
                      {form.timeline === timeline.id && <Check className="w-5 h-5 text-primary" />}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-display font-bold mb-6 text-center">Any additional details?</h2>
              <Card className="p-6 bg-card border-white/10">
                <div className="space-y-2">
                  <Label>Project Details (Optional)</Label>
                  <Textarea
                    data-testid="input-quote-details"
                    placeholder="Tell us more about your project, specific requirements, or anything else we should know..."
                    rows={6}
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                  />
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between mt-8">
          {step > 1 ? (
            <Button variant="outline" onClick={prevStep}>
              Back
            </Button>
          ) : (
            <div />
          )}
          
          {step < 5 ? (
            <Button
              onClick={nextStep}
              disabled={!canProceed()}
              data-testid="button-next-step"
            >
              Continue <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={sendQuote.isPending}
              data-testid="button-submit-quote"
              className="bg-gradient-to-r from-primary to-secondary"
            >
              {sendQuote.isPending ? "Submitting..." : "Get My Quote"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
