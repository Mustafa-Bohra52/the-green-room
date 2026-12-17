import React, { useState } from "react";
import { Send, MessageCircle, MapPin, Phone, Mail, Clock, Check, Instagram, ArrowUpRight } from "lucide-react";
import { INSTAGRAM_PROFILE } from "@/src/data/mockData";
import { isValidEmail, sanitizeTextInput } from "@/src/lib/security";

interface FooterProps {
  onOpen404: () => void;
  onNavigateConsultation?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpen404, onNavigateConsultation }) => {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== "") return;
    const cleanEmail = sanitizeTextInput(email, 254);
    if (isValidEmail(cleanEmail)) {
      setEmail(cleanEmail);
      setSubscribed(true);
    }
  };

  return (
    <footer className="relative w-full bg-[#16261C] pt-20 pb-12 px-6 lg:px-12 text-[#EFEAE0] border-t border-[#A9803E]/20">
      <div className="mx-auto max-w-7xl">
        {/* Top Newsletter & Brand Statement Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#EFEAE0]/10">
          {/* Brand Vision */}
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-3xl font-semibold text-[#EFEAE0]">
              The Green Room
            </h2>
            <p className="text-xs uppercase tracking-widest text-[#A9803E]">
              Crafted Green Spaces · Udaipur
            </p>
            <p className="text-sm text-[#E4DDCE]/80 max-w-md leading-relaxed font-light">
              Hospitality-grade artificial greenery and hand-chiseled planters engineered to survive Rajasthan’s sun, dust, and arid heat. Furnishing homes, luxury resorts, and architectural studios.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/912942428890?text=Hello%20The%20Green%20Room,%20I%20would%20like%20to%20enquire%20about%20greenery%20for%20my%20property%20in%20Udaipur"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1EBE5D] transition-colors shadow-md"
              >
                <MessageCircle className="size-4" />
                <span>Chat with Udaipur Stylist on WhatsApp</span>
              </a>
              <a
                href={INSTAGRAM_PROFILE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#EFEAE0]/25 bg-[#1F3327] px-4 py-2.5 text-xs font-medium text-[#EFEAE0] hover:border-[#A9803E] hover:text-[#A9803E] transition-colors"
              >
                <Instagram className="size-4 text-[#A9803E]" />
                <span>{INSTAGRAM_PROFILE.handle}</span>
              </a>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#A9803E] font-medium block">
                The Botanical Dispatch
              </span>
              <h3 className="mt-1 font-serif text-xl text-[#EFEAE0]">
                Receive private portfolio releases & design notes
              </h3>
              <p className="mt-1 text-xs text-[#E4DDCE]/70 leading-relaxed font-light">
                Sent once a month. No promotional spam. Only styling guides for heritage and desert architecture.
              </p>
            </div>

            <div className="mt-6">
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-[#A9803E] bg-[#1F3327] p-3 rounded-lg border border-[#A9803E]/30">
                  <Check className="size-4" />
                  <span>You are subscribed to The Botanical Dispatch. Welcome.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="newsletter-website">Website</label>
                    <input
                      id="newsletter-website"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <input
                    type="email"
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="flex-1 rounded-lg bg-[#1F3327] px-4 py-2.5 text-xs text-[#EFEAE0] border border-[#EFEAE0]/20 focus:border-[#A9803E] focus:outline-none placeholder:text-[#E4DDCE]/40"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#A9803E] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#8F6A2E] transition-colors flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <span>Subscribe</span>
                    <Send className="size-3" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Middle Navigation & Contact Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-b border-[#EFEAE0]/10 text-xs">
          {/* Udaipur Showroom */}
          <div className="space-y-3">
            <span className="uppercase tracking-wider text-[#A9803E] font-medium block">
              Udaipur Atelier & Showroom
            </span>
            <div className="flex items-start gap-2 text-[#E4DDCE]/80 leading-relaxed">
              <MapPin className="size-4 text-[#A9803E] shrink-0 mt-0.5" />
              <a
                href="https://maps.google.com/?q=24.5854,73.7125"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#A9803E] transition-colors inline-flex items-start gap-1"
              >
                <span>
                  7 Saheli Nagar, Near Fatehsagar Lake Road, Udaipur, Rajasthan 313001
                </span>
                <ArrowUpRight className="size-3.5 shrink-0 mt-0.5 text-[#A9803E]" />
              </a>
            </div>
            <div className="flex items-center gap-2 text-[#E4DDCE]/80">
              <Clock className="size-4 text-[#A9803E] shrink-0" />
              <span>Monday – Saturday: 10:00 to 20:00</span>
            </div>
          </div>

          {/* Contact Concierge */}
          <div className="space-y-3">
            <span className="uppercase tracking-wider text-[#A9803E] font-medium block">
              Client Concierge
            </span>
            <div className="flex items-center gap-2 text-[#E4DDCE]/80">
              <Phone className="size-4 text-[#A9803E] shrink-0" />
              <a href="tel:+912942428890" className="hover:text-[#A9803E] transition-colors">
                +91 294 242 8890
              </a>
            </div>
            <div className="flex items-center gap-2 text-[#E4DDCE]/80">
              <Mail className="size-4 text-[#A9803E] shrink-0" />
              <a
                href="mailto:concierge@thegreenroom.space"
                className="hover:text-[#A9803E] transition-colors"
              >
                concierge@thegreenroom.space
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-2">
            <span className="uppercase tracking-wider text-[#A9803E] font-medium block">
              Navigation
            </span>
            <ul className="space-y-1.5 text-[#E4DDCE]/80">
              <li>
                <a href="#story" className="hover:text-[#A9803E] transition-colors">
                  Our Philosophy
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-[#A9803E] transition-colors">
                  Botanical Specimen Collection
                </a>
              </li>
              <li>
                <a href="#hospitality" className="hover:text-[#A9803E] transition-colors">
                  Commercial Fit-Outs
                </a>
              </li>
              <li>
                <a href="#guarantee" className="hover:text-[#A9803E] transition-colors">
                  Udaipur Sun Guarantee
                </a>
              </li>
              <li>
                <a href="#instagram-feed" className="hover:text-[#A9803E] transition-colors">
                  Instagram Gallery
                </a>
              </li>
              <li>
                <a
                  href="/consultation"
                  onClick={(e) => {
                    if (onNavigateConsultation) {
                      e.preventDefault();
                      onNavigateConsultation();
                    }
                  }}
                  className="text-[#A9803E] hover:underline transition-colors"
                >
                  Free Udaipur Styling Visit
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#A9803E] transition-colors">
                  Showroom &amp; UV FAQ
                </a>
              </li>
              <li>
                <button
                  onClick={onOpen404}
                  className="hover:text-[#A9803E] transition-colors text-left"
                >
                  Lost Plant (404 View)
                </button>
              </li>
            </ul>
          </div>

          {/* Guarantee & Licensing */}
          <div className="space-y-2">
            <span className="uppercase tracking-wider text-[#A9803E] font-medium block">
              Standards & Integrity
            </span>
            <p className="text-[#E4DDCE]/70 leading-relaxed font-light">
              Certified UV-50+ molecular resin. ISO 9001 material compliance. Hand-finished by local Rajasthan stone carvers.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#E4DDCE]/60">
          <div>
            © {new Date().getFullYear()} The Green Room. All rights reserved. Crafted in Udaipur, India.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] text-[#E4DDCE]/50">
              Architectural Greenery &amp; Signature Vessels · The Green Room Udaipur
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
