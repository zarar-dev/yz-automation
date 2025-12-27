import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Send, CheckCircle, AlertCircle, ChevronDown } from "lucide-react";
import { useMutation } from "@tanstack/react-query";

interface ContactForm {
  name: string;
  email: string;
  service: string;
  businessName: string;
  message: string;
}

const services = [
  "AI Voice Agents",
  "Lead Automation",
  "CRM Integration",
  "Web Development",
  "SaaS Promo Videos",
  "Custom Automation",
  "Other"
];

export default function Contact() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    service: "",
    businessName: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [isServiceOpen, setIsServiceOpen] = useState(false);

  const sendEmail = useMutation({
    mutationFn: async (data: ContactForm) => {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to send message");
      }
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      setForm({ name: "", email: "", service: "", businessName: "", message: "" });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendEmail.mutate(form);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Mail className="w-4 h-4" />
            Get in Touch
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Contact <span className="text-primary">Us</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Have a project in mind? Let's discuss how we can help automate your business.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-card border-primary/20">
            <CardHeader>
              <CardTitle className="font-display">Send us a message</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-display font-bold mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground mb-6">
                    Thank you for reaching out. We'll get back to you shortly.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline">
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        data-testid="input-contact-name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        data-testid="input-contact-email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service</Label>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsServiceOpen(!isServiceOpen)}
                        data-testid="select-contact-service"
                        className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-transparent backdrop-blur-md border border-white/20 text-left hover:border-white/40 transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                        style={{ background: 'rgba(255, 255, 255, 0.03)' }}
                      >
                        <span className={form.service ? "text-foreground" : "text-muted-foreground"}>
                          {form.service || "Select a service"}
                        </span>
                        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${isServiceOpen ? "rotate-180" : ""}`} />
                      </button>
                      {isServiceOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.15 }}
                          className="absolute z-50 mt-2 w-full rounded-xl border border-white/20 shadow-2xl overflow-hidden"
                          style={{ background: 'rgba(20, 20, 25, 0.85)', backdropFilter: 'blur(20px)' }}
                        >
                          {services.map((service) => (
                            <button
                              key={service}
                              type="button"
                              onClick={() => {
                                setForm({ ...form, service });
                                setIsServiceOpen(false);
                              }}
                              data-testid={`option-service-${service.toLowerCase().replace(/\s+/g, '-')}`}
                              className={`w-full px-4 py-3 text-left transition-all ${form.service === service ? "bg-primary/20 text-primary" : "hover:bg-white/5"}`}
                            >
                              {service}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input
                      id="businessName"
                      data-testid="input-contact-business"
                      placeholder="Your company or business name"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      data-testid="input-contact-message"
                      placeholder="Tell us about your project..."
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                    />
                  </div>

                  {sendEmail.isError && (
                    <div className="flex items-center gap-2 text-red-500 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      {sendEmail.error?.message || "Failed to send message. Please try again."}
                    </div>
                  )}

                  <Button
                    type="submit"
                    data-testid="button-contact-submit"
                    className="w-full"
                    disabled={sendEmail.isPending}
                  >
                    {sendEmail.isPending ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
