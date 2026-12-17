import React, { useState } from "react";
import { Send, CheckCircle2, Phone, MapPin, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/src/components/ui/dialog";
import { isValidPhone, sanitizeTextInput } from "@/src/lib/security";

interface PropertyEnquiryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const PropertyEnquiryModal: React.FC<PropertyEnquiryModalProps> = ({
  open,
  onOpenChange,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [propertyType, setPropertyType] = useState("Private Home / Villa");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== "") return;
    const cleanName = sanitizeTextInput(name, 100);
    const cleanPhone = sanitizeTextInput(phone, 24);
    if (!cleanName) {
      setError("Please enter your name.");
      return;
    }
    if (!isValidPhone(cleanPhone)) {
      setError("Please enter a valid contact phone number.");
      return;
    }
    setError("");
    setName(cleanName);
    setPhone(cleanPhone);
    setDetails(sanitizeTextInput(details, 1000));
    setSubmitted(true);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-6 sm:p-8 bg-[#EFEAE0] text-[#22201C] border border-[#16261C]/20 shadow-2xl rounded-3xl">
        <DialogHeader>
          <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
            <Sparkles className="size-3.5" />
            Bespoke Styling Concierge
          </span>
          <DialogTitle className="font-serif text-2xl sm:text-3xl text-[#16261C] mt-1">
            Enquire for your property
          </DialogTitle>
          <DialogDescription className="text-xs text-[#22201C]/75 leading-relaxed">
            Whether furnishing a heritage haveli, terrace overlooking Lake Pichola, or private residence, our design director visits your property in Udaipur with live material samples.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#16261C] text-[#A9803E]">
              <CheckCircle2 className="size-7" />
            </div>
            <h4 className="font-serif text-2xl text-[#16261C]">Enquiry Received</h4>
            <p className="text-xs text-[#22201C]/80 max-w-xs mx-auto leading-relaxed">
              Thank you, {name}. Our Udaipur concierge will call {phone} within 24 hours to arrange your private design consultation.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onOpenChange(false);
              }}
              className="mt-4 rounded-lg bg-[#16261C] px-6 py-2.5 text-xs text-[#EFEAE0] hover:bg-[#A9803E]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="property-enquiry-website">Website</label>
              <input
                id="property-enquiry-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#22201C]/70 mb-1 font-medium">
                Your Name *
              </label>
              <input
                type="text"
                required
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Maharana Pratap / Ananya Singh"
                className="w-full rounded-lg bg-[#E4DDCE]/60 px-3.5 py-2.5 text-sm text-[#16261C] border border-[#16261C]/20 focus:border-[#A9803E] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#22201C]/70 mb-1 font-medium">
                  Contact Phone *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={24}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98290 XXXXX"
                  className="w-full rounded-lg bg-[#E4DDCE]/60 px-3.5 py-2.5 text-sm text-[#16261C] border border-[#16261C]/20 focus:border-[#A9803E] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#22201C]/70 mb-1 font-medium">
                  Property Type
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full rounded-lg bg-[#E4DDCE]/60 px-3.5 py-2.5 text-sm text-[#16261C] border border-[#16261C]/20 focus:border-[#A9803E] focus:outline-none"
                >
                  <option>Private Home / Villa</option>
                  <option>Heritage Haveli / Palace</option>
                  <option>Boutique Hotel / Resort</option>
                  <option>Architectural Studio</option>
                  <option>Restaurant / Café</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#22201C]/70 mb-1 font-medium">
                Space Dimensions or Specific Requirements
              </label>
              <textarea
                rows={3}
                maxLength={1000}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Tell us about the light, ceiling heights, or preferred specimens (e.g. Signature Ficus for foyer, Monstera in spun brass for salon)..."
                className="w-full rounded-lg bg-[#E4DDCE]/60 px-3.5 py-2.5 text-sm text-[#16261C] border border-[#16261C]/20 focus:border-[#A9803E] focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-xs text-red-700 font-medium" role="alert">
                {error}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                className="w-full rounded-lg bg-[#16261C] py-3 text-xs font-semibold text-[#EFEAE0] hover:bg-[#A9803E] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Send className="size-3.5" />
                <span>Request Concierge Consultation</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 pt-2 text-[11px] text-[#22201C]/60">
              <span className="flex items-center gap-1">
                <MapPin className="size-3 text-[#A9803E]" />
                Showroom in Saheli Nagar
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Phone className="size-3 text-[#A9803E]" />
                +91 294 242 8890
              </span>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
