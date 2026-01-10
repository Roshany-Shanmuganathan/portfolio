"use client";

import { Button } from "@/components/ui/button";
import { Phone, MapPin, Send, Mail } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Thank you! Your message has been sent.");
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8">Contact <span className="text-primary text-glow">Me</span></h2>
            <p className="text-muted-foreground text-lg mb-12 max-w-md">
              I&apos;m always open to discussing new opportunities, collaborations, or just a coffee chat about web development.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="bg-secondary p-4 rounded-2xl border border-primary/20 group-hover:border-primary/50 transition-all glow-border">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-primary font-medium uppercase tracking-wider">Call Me</p>
                  <p className="text-lg font-semibold">+94 XX XXX XXXX</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group">
                <div className="bg-secondary p-4 rounded-2xl border border-primary/20 group-hover:border-primary/50 transition-all glow-border">
                  <Mail className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-primary font-medium uppercase tracking-wider">Email</p>
                  <p className="text-lg font-semibold">roshany@example.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="bg-secondary p-4 rounded-2xl border border-primary/20 group-hover:border-primary/50 transition-all glow-border">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-primary font-medium uppercase tracking-wider">Location</p>
                  <p className="text-lg font-semibold">Vavuniya, Sri Lanka</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-secondary/50 backdrop-blur-md border border-primary/20 p-8 md:p-12 rounded-3xl glow-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Your name"
                    className="w-full bg-background/50 border border-primary/20 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground ml-1">Email</label>
                  <input 
                    required
                    type="email" 
                    placeholder="your@email.com"
                    className="w-full bg-background/50 border border-primary/20 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/30"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground ml-1">Message</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full bg-background/50 border border-primary/20 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/30 resize-none"
                ></textarea>
              </div>
              <Button 
                disabled={isSubmitting}
                className="w-full py-7 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all text-lg font-bold glow-cyan"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && <Send size={20} className="ml-2" />}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
