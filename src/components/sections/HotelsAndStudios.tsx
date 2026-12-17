import React, { useState } from "react";
import { Building2, Send, CheckCircle2, ShieldCheck, PhoneCall, Sparkles } from "lucide-react";
import { Skiper73InfiniteCanvas, CanvasItem } from "@/src/components/ui/skiper-ui/skiper73";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/src/components/ui/dialog";
import { isValidEmail, isValidPhone, sanitizeTextInput } from "@/src/lib/security";

const HOSPITALITY_GALLERY: CanvasItem[] = [
  {
    id: "install-1",
    title: "Signature Ficus in Textured Limestone",
    location: "Saheli Nagar, Udaipur",
    category: "Boutique Hotel Lobby",
    aspect: "16:9",
    image: "/plants/post_4_1_3.png",
    tag: "2.3m UV-60+ Ficus canopy",
  },
  {
    id: "install-2",
    title: "Monstera Deliciosa in Spun Brass",
    location: "Lake Pichola Suite",
    category: "Luxury Salon",
    aspect: "4:3",
    image: "/plants/product_statement_2.jpg",
    tag: "Fluted plinth pedestal",
  },
  {
    id: "install-3",
    title: "Broad-Leaf Alocasia Timber Lounge",
    location: "Fateh Sagar Road, Udaipur",
    category: "Private Residence",
    aspect: "16:9",
    image: "/plants/post_4_1_1.png",
    tag: "Sandstone pebble vessel",
  },
  {
    id: "install-4",
    title: "Architectural Foxtail Grass Bay",
    location: "Sukhadia Circle, Udaipur",
    category: "Design Atelier",
    aspect: "1:1",
    image: "/plants/post_1_1_1.png",
    tag: "Sunlit window bay",
  },
  {
    id: "install-5",
    title: "Variegated Dieffenbachia Suite",
    location: "Udaipur Hospitality Wing",
    category: "Executive Lounge",
    aspect: "4:3",
    image: "/plants/post_3_1_1.png",
    tag: "Speckled stone cylinder",
  },
  {
    id: "install-6",
    title: "Bird of Paradise Brass Pedestal",
    location: "The Green Room Gallery",
    category: "Architectural Foyer",
    aspect: "16:9",
    image: "/plants/product_statement_1.jpg",
    tag: "Hand-spun brass bowl",
  },
];

interface QuoteFormData {
  propertyName: string;
  contactName: string;
  email: string;
  phone: string;
  projectType: string;
  estimatedQuantity: string;
  specifications: string;
}

export const HotelsAndStudios: React.FC = () => {
  const [formData, setFormData] = useState<QuoteFormData>({
    propertyName: "",
    contactName: "",
    email: "",
    phone: "",
    projectType: "Heritage Hotel / Resort",
    estimatedQuantity: "10-25 units",
    specifications: "",
  });

  const [errors, setErrors] = useState<Partial<QuoteFormData>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [selectedCanvasItem, setSelectedCanvasItem] = useState<CanvasItem | null>(null);

  const validate = () => {
    const errs: Partial<QuoteFormData> = {};
    const propertyName = sanitizeTextInput(formData.propertyName, 120);
    const contactName = sanitizeTextInput(formData.contactName, 100);
    const email = sanitizeTextInput(formData.email, 254);
    const phone = sanitizeTextInput(formData.phone, 24);

    if (!propertyName) errs.propertyName = "Property name is required";
    if (!contactName) errs.contactName = "Contact person name is required";
    if (!isValidEmail(email))
      errs.email = "Valid professional email is required";
    if (!isValidPhone(phone))
      errs.phone = "Valid phone number is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== "") return;
    if (validate()) {
      setFormData((prev) => ({
        ...prev,
        propertyName: sanitizeTextInput(prev.propertyName, 120),
        contactName: sanitizeTextInput(prev.contactName, 100),
        email: sanitizeTextInput(prev.email, 254),
        phone: sanitizeTextInput(prev.phone, 24),
        specifications: sanitizeTextInput(prev.specifications, 1000),
      }));
      setIsSubmitted(true);
    }
  };

  return (
    <section
      id="hospitality"
      className="relative w-full bg-[#16261C] py-24 px-6 lg:px-12 text-[#EFEAE0] border-t border-[#A9803E]/20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header: Serious, architectural tone */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
            <Building2 className="size-4" />
            Hospitality & Commercial Division
          </span>
          <h2
            className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#EFEAE0] leading-tight"
            style={{ textWrap: "balance" }}
          >
            For luxury hotels, heritage Havelis, and architecture studios.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#E4DDCE]/85 leading-relaxed font-light">
            We provide turnkey botanical architecture for large-scale properties across Rajasthan. From scale drawings and custom base weights to freight logistics directly to your site.
          </p>
        </div>

        {/* Skiper 73 Infinite Canvas: Past Installs Gallery */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-xl text-[#EFEAE0]">
              The Green Room Install Archive
            </h3>
            <span className="text-xs text-[#A9803E] font-mono">
              CURATED SPECIMEN GALLERY
            </span>
          </div>

          <Skiper73InfiniteCanvas
            items={HOSPITALITY_GALLERY}
            onSelectItem={(item) => setSelectedCanvasItem(item)}
          />
        </div>

        {/* Commercial Specifications & Quote Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Commercial Procurement Capabilities */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#1F3327] p-8 border border-[#A9803E]/20">
              <h3 className="font-serif text-2xl text-[#EFEAE0]">
                Commercial Capabilities
              </h3>
              <p className="mt-2 text-sm text-[#E4DDCE]/80 leading-relaxed font-light">
                Designed for property managers, interior stylists, and hospitality architects who require permanent excellence.
              </p>

              <div className="mt-6 space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-4 text-[#A9803E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#EFEAE0] block">Architectural CAD & Spacial Planning</strong>
                    <span className="text-[#E4DDCE]/70">We furnish 3D models and layout clearances for alcoves and jharokha bays.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-4 text-[#A9803E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#EFEAE0] block">Custom Planter Chiseling</strong>
                    <span className="text-[#E4DDCE]/70">Stone vessels matched precisely to your property's Mewar sandstone or Makrana marble.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-4 text-[#A9803E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#EFEAE0] block">Dedicated Project Concierge</strong>
                    <span className="text-[#E4DDCE]/70">Single point of contact from sample presentation in Udaipur to installation.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="size-4 text-[#A9803E] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#EFEAE0] block">Dedicated Project Procurement</strong>
                    <span className="text-[#E4DDCE]/70">Custom fit-out planning for hospitality suites, lounges, and multi-room residences.</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#EFEAE0]/15 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-[#A9803E]">
                  <PhoneCall className="size-4" />
                  <span>Direct Udaipur Office: +91 294 242 8890</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: "Request a bulk quote" Form (Validated) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#1F3327] p-8 lg:p-10 border border-[#A9803E]/30">
            {isSubmitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#A9803E]/20 text-[#A9803E] border border-[#A9803E]">
                  <CheckCircle2 className="size-8" />
                </div>
                <h3 className="mt-6 font-serif text-3xl text-[#EFEAE0]">
                  Quote Request Received
                </h3>
                <p className="mt-3 text-sm text-[#E4DDCE]/80 max-w-md mx-auto leading-relaxed">
                  Thank you, {formData.contactName}. Our commercial design director in Udaipur will review your property details for{" "}
                  <span className="text-[#A9803E] font-medium">{formData.propertyName}</span> and respond within one business day with material specifications and project timelines.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      propertyName: "",
                      contactName: "",
                      email: "",
                      phone: "",
                      projectType: "Heritage Hotel / Resort",
                      estimatedQuantity: "10-25 units",
                      specifications: "",
                    });
                  }}
                  className="mt-8 rounded-lg border border-[#A9803E] px-6 py-2.5 text-xs text-[#EFEAE0] hover:bg-[#A9803E] transition-colors"
                >
                  Submit another property enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="hospitality-website">Company Website</label>
                  <input
                    id="hospitality-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-[#EFEAE0]">
                    Request a project consultation
                  </h3>
                  <p className="mt-1 text-xs text-[#E4DDCE]/70">
                    Receive custom procurement plans, CAD dimension sheets, and sample stone or brass finishes.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Property Name */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#E4DDCE]/80 mb-1.5 font-medium">
                      Property or Firm Name *
                    </label>
                    <input
                      type="text"
                      maxLength={120}
                      value={formData.propertyName}
                      onChange={(e) =>
                        setFormData({ ...formData, propertyName: e.target.value })
                      }
                      placeholder="e.g. Haveli Pichola, Taj Lake Studio"
                      className="w-full rounded-lg bg-[#16261C] px-3.5 py-2.5 text-sm text-[#EFEAE0] border border-[#EFEAE0]/20 focus:border-[#A9803E] focus:outline-none placeholder:text-[#E4DDCE]/30"
                    />
                    {errors.propertyName && (
                      <span className="text-[11px] text-red-400 mt-1 block">
                        {errors.propertyName}
                      </span>
                    )}
                  </div>

                  {/* Contact Person Name */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#E4DDCE]/80 mb-1.5 font-medium">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      maxLength={100}
                      value={formData.contactName}
                      onChange={(e) =>
                        setFormData({ ...formData, contactName: e.target.value })
                      }
                      placeholder="e.g. Vikram Singh"
                      className="w-full rounded-lg bg-[#16261C] px-3.5 py-2.5 text-sm text-[#EFEAE0] border border-[#EFEAE0]/20 focus:border-[#A9803E] focus:outline-none placeholder:text-[#E4DDCE]/30"
                    />
                    {errors.contactName && (
                      <span className="text-[11px] text-red-400 mt-1 block">
                        {errors.contactName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#E4DDCE]/80 mb-1.5 font-medium">
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      maxLength={254}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="concierge@hotel.com"
                      className="w-full rounded-lg bg-[#16261C] px-3.5 py-2.5 text-sm text-[#EFEAE0] border border-[#EFEAE0]/20 focus:border-[#A9803E] focus:outline-none placeholder:text-[#E4DDCE]/30"
                    />
                    {errors.email && (
                      <span className="text-[11px] text-red-400 mt-1 block">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#E4DDCE]/80 mb-1.5 font-medium">
                      Direct Telephone *
                    </label>
                    <input
                      type="tel"
                      maxLength={24}
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+91 98290 XXXXX"
                      className="w-full rounded-lg bg-[#16261C] px-3.5 py-2.5 text-sm text-[#EFEAE0] border border-[#EFEAE0]/20 focus:border-[#A9803E] focus:outline-none placeholder:text-[#E4DDCE]/30 font-mono"
                    />
                    {errors.phone && (
                      <span className="text-[11px] text-red-400 mt-1 block">
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Project Type */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#E4DDCE]/80 mb-1.5 font-medium">
                      Property Category
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) =>
                        setFormData({ ...formData, projectType: e.target.value })
                      }
                      className="w-full rounded-lg bg-[#16261C] px-3.5 py-2.5 text-sm text-[#EFEAE0] border border-[#EFEAE0]/20 focus:border-[#A9803E] focus:outline-none"
                    >
                      <option>Heritage Hotel / Palace Resort</option>
                      <option>Boutique Lake Villa / Haveli</option>
                      <option>Architectural Design Studio</option>
                      <option>Luxury Café / Fine Dining</option>
                      <option>Private Estate & Grounds</option>
                    </select>
                  </div>

                  {/* Estimated Quantity */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#E4DDCE]/80 mb-1.5 font-medium">
                      Estimated Scope
                    </label>
                    <select
                      value={formData.estimatedQuantity}
                      onChange={(e) =>
                        setFormData({ ...formData, estimatedQuantity: e.target.value })
                      }
                      className="w-full rounded-lg bg-[#16261C] px-3.5 py-2.5 text-sm text-[#EFEAE0] border border-[#EFEAE0]/20 focus:border-[#A9803E] focus:outline-none"
                    >
                      <option>1–5 Statement Trees (Suite fit-out)</option>
                      <option>6–15 Pieces (Salon & Dining)</option>
                      <option>16–40 Pieces (Full Hotel Wing)</option>
                      <option>50+ Pieces (Complete Property Overhaul)</option>
                    </select>
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#E4DDCE]/80 mb-1.5 font-medium">
                    Project Notes & Timeline
                  </label>
                  <textarea
                    rows={3}
                    maxLength={1000}
                    value={formData.specifications}
                    onChange={(e) =>
                      setFormData({ ...formData, specifications: e.target.value })
                    }
                    placeholder="Tell us about the space (e.g. courtyard sun exposure, ceiling heights, target completion date)..."
                    className="w-full rounded-lg bg-[#16261C] px-3.5 py-2.5 text-sm text-[#EFEAE0] border border-[#EFEAE0]/20 focus:border-[#A9803E] focus:outline-none placeholder:text-[#E4DDCE]/30"
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#A9803E] py-3 text-sm font-medium text-white hover:bg-[#8F6A2E] transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <Send className="size-4" />
                  <span>Submit Property Enquiry</span>
                </button>
                <div className="text-center text-[11px] text-[#E4DDCE]/60">
                  Concierge responds within 24 hours · NDA & trade terms provided
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Install Details Modal */}
      {selectedCanvasItem && (
        <Dialog
          open={!!selectedCanvasItem}
          onOpenChange={(open) => !open && setSelectedCanvasItem(null)}
        >
          <DialogContent className="max-w-xl p-6 bg-[#1F3327] text-[#EFEAE0] border border-[#A9803E]/30">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-[#EFEAE0]">
                {selectedCanvasItem.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-[#A9803E]">
                {selectedCanvasItem.location} · {selectedCanvasItem.category}
              </DialogDescription>
            </DialogHeader>
            <div className="relative h-64 w-full overflow-hidden arch-window mt-3">
              <img
                src={selectedCanvasItem.image}
                alt={selectedCanvasItem.title}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="mt-4 text-xs text-[#E4DDCE]/80 leading-relaxed">
              Crafted with weighted limestone, sandstone, or spun brass vessels by The Green Room, Udaipur. Zero watering, shedding, or marble floor staining required.
            </div>
            <div className="mt-4 pt-3 border-t border-[#EFEAE0]/15 flex justify-end">
              <button
                onClick={() => setSelectedCanvasItem(null)}
                className="rounded-lg bg-[#16261C] px-4 py-2 text-xs font-medium text-[#EFEAE0] hover:bg-[#A9803E]"
              >
                Close install view
              </button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
};
