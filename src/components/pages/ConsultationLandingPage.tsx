import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { isValidPhone, sanitizeTextInput } from "@/src/lib/security";

interface ConsultationLandingPageProps {
  onNavigateHome: () => void;
}

const SAMPLE_SPECIMENS = [
  {
    id: "monstera-brass",
    name: "Monstera Deliciosa in Spun Brass",
    detail: "1.8m · Fluted cream plinth",
    image: "/plants/product_statement_2.jpg",
  },
  {
    id: "ficus-limestone",
    name: "The Signature Ficus Tree",
    detail: "2.3m · Textured limestone",
    image: "/plants/post_4_1_3.png",
  },
  {
    id: "alocasia-sandstone",
    name: "Broad-Leaf Alocasia",
    detail: "1.4m · Warm sandstone vessel",
    image: "/plants/post_4_1_1.png",
  },
  {
    id: "foxtail-limestone",
    name: "Architectural Foxtail Grass",
    detail: "1.7m · Limestone egg planter",
    image: "/plants/post_1_1_1.png",
  },
];

const COMPARISON_ROWS = [
  {
    factor: "48°C Rajasthan Summer Sun",
    live: "Leaves scorch, yellow, and turn brittle within weeks",
    greenRoom: "UV-50+ & UV-60+ molecular resin stays vibrant for 10+ years",
  },
  {
    factor: "Makrana Marble & Teak Floors",
    live: "Water runoff and hard-water calcium leave permanent stains",
    greenRoom: "Zero watering, zero drip trays, protective felt vessel bases",
  },
  {
    factor: "Ongoing Caretaker Effort",
    live: "Requires daily watering, misting, pruning, and pest control",
    greenRoom: "Anti-static dust shield—a light quarterly wipe is all it takes",
  },
  {
    factor: "Hospitality & AC Consistency",
    live: "Droops under heavy air conditioning or neglected weekends",
    greenRoom: "Always photo-ready for guests, events, and architectural shoots",
  },
];

const CONSULTATION_FAQS = [
  {
    q: "Is the Udaipur property styling visit completely free?",
    a: "Yes. Our Udaipur styling visit and on-site sample preview carry zero consultation fee and zero obligation.",
  },
  {
    q: "What does your design director bring to the visit?",
    a: "We bring real UV-50+ foliage samples, stone and spun brass vessel finishes, river pebble swatches, and height-scale guidance tailored to your ceilings and daylight.",
  },
  {
    q: "What if my property is outside Udaipur?",
    a: "Select 'Outside Udaipur (Virtual Sample Preview)' in the form. We conduct a live video room walk-through and dispatch physical foliage and stone swatches directly to your studio or site.",
  },
  {
    q: "How soon after the visit can specimens be installed?",
    a: "Curated in-stock specimens in Udaipur can be placed within 3–5 days, while bespoke multi-room or hotel fit-outs follow an agreed project timeline.",
  },
];

export const ConsultationLandingPage: React.FC<ConsultationLandingPageProps> = ({
  onNavigateHome,
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [propertyType, setPropertyType] = useState("Private Villa / Residence");
  const [area, setArea] = useState("Saheli Nagar / Fateh Sagar");
  const [visitWindow, setVisitWindow] = useState("Morning (10:00 – 13:00)");
  const [selectedSamples, setSelectedSamples] = useState<string[]>([
    "Monstera Deliciosa in Spun Brass",
  ]);
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleSample = (sampleName: string) => {
    setSelectedSamples((prev) =>
      prev.includes(sampleName)
        ? prev.filter((item) => item !== sampleName)
        : [...prev, sampleName]
    );
  };

  const scrollToForm = () => {
    const el = document.getElementById("book-visit");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== "") return;

    const cleanName = sanitizeTextInput(name, 100);
    const cleanPhone = sanitizeTextInput(phone, 24);
    const cleanNotes = sanitizeTextInput(notes, 600);

    if (!cleanName) {
      setError("Please enter your name so our stylist knows who to ask for.");
      return;
    }
    if (!isValidPhone(cleanPhone)) {
      setError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    setError("");
    setName(cleanName);
    setPhone(cleanPhone);
    setNotes(cleanNotes);
    setSubmittedRef(`TGR-VISIT-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const whatsappText = encodeURIComponent(
    `Hello The Green Room, I would like to book a free Udaipur property styling visit.${
      name ? ` Name: ${name}.` : ""
    }${area ? ` Area: ${area}.` : ""}${
      selectedSamples.length ? ` Samples of interest: ${selectedSamples.join(", ")}.` : ""
    }`
  );

  return (
    <div className="min-h-screen bg-[#EFEAE0] text-[#22201C] font-sans pb-20 md:pb-0">
      {/* Focused Distraction-Free Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#16261C]/10 bg-[#EFEAE0]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 lg:px-12">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#16261C]/75 hover:text-[#A9803E] transition-colors cursor-pointer"
            >
              <ArrowLeft className="size-3.5" />
              <span className="hidden sm:inline">Main Site</span>
            </button>
            <span className="h-4 w-[1px] bg-[#16261C]/15 hidden sm:inline-block" />
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="font-serif text-lg sm:text-xl font-semibold text-[#16261C] tracking-tight"
            >
              The Green Room
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-xs text-[#22201C]/70">
              <MapPin className="size-3.5 text-[#A9803E]" />
              Saheli Nagar, Udaipur
            </span>
            <a
              href={`https://wa.me/912942428890?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#16261C]/20 px-3.5 py-2 text-xs font-medium text-[#16261C] hover:border-[#A9803E] hover:text-[#A9803E] transition-colors"
            >
              <MessageCircle className="size-3.5 text-[#25D366]" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={scrollToForm}
              className="rounded-lg bg-[#16261C] px-4 py-2 text-xs font-medium text-[#EFEAE0] hover:bg-[#A9803E] transition-colors cursor-pointer"
            >
              Book Free Visit
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Section 1: Above-the-Fold Split Conversion Hero */}
        <section
          id="book-visit"
          className="relative bg-[#16261C] py-14 sm:py-20 px-6 lg:px-12 text-[#EFEAE0] overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-32 left-1/4 size-[520px] rounded-full bg-[#1F3327] blur-3xl opacity-70" />
          <div className="pointer-events-none absolute -bottom-32 right-0 size-[420px] rounded-full bg-[#A9803E]/10 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: High-Clarity Offer & Value Bullets */}
            <div className="lg:col-span-6 space-y-6 pt-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A9803E]/40 bg-[#1F3327] px-3.5 py-1.5 text-xs font-medium text-[#A9803E]">
                <Sparkles className="size-3.5" />
                <span>Complimentary Udaipur On-Site Consultation</span>
              </div>

              <h1
                className="font-serif text-3xl sm:text-5xl font-light text-[#EFEAE0] leading-[1.12] tracking-tight"
                style={{ textWrap: "balance" }}
              >
                See our UV-50+ botanicals in your own rooms before you decide.
              </h1>

              <p className="text-base sm:text-lg text-[#E4DDCE]/85 leading-relaxed font-light max-w-xl">
                Our Udaipur design director visits your home, villa, or hospitality property with live foliage samples, stone &amp; spun brass finishes, and custom proportion guidance—at zero cost and zero obligation.
              </p>

              {/* 3 Conversion Bullets */}
              <ul className="space-y-3 pt-1 text-sm text-[#EFEAE0]/90">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-[#A9803E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-white">Physical foliage &amp; vessel swatches on site:</strong>{" "}
                    inspect RealTouch leaf grain, limestone, sandstone, and brushed brass in your actual light.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-[#A9803E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-white">Room-by-room placement plan:</strong>{" "}
                    exact height, canopy spread, and floor-safe weighting tailored to every alcove and window bay.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="size-5 text-[#A9803E] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium text-white">10-year Udaipur sun warranty:</strong>{" "}
                    engineered up to 48°C with zero watering and zero Makrana marble staining.
                  </span>
                </li>
              </ul>

              {/* Visual Trust Preview Card */}
              <div className="mt-6 flex items-center gap-4 rounded-2xl bg-[#1F3327]/90 p-4 border border-[#A9803E]/25 max-w-lg">
                <div className="size-20 arch-window overflow-hidden bg-[#16261C] shrink-0 border border-[#A9803E]/30">
                  <img
                    src="/plants/product_statement_2.jpg"
                    alt="Monstera Deliciosa in hand-spun brass bowl by The Green Room"
                    fetchPriority="high"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="text-xs space-y-1">
                  <div className="font-serif text-base text-[#EFEAE0]">
                    100+ Udaipur homes &amp; suites styled
                  </div>
                  <p className="text-[#E4DDCE]/75 leading-relaxed">
                    Trusted by private villas, heritage properties, and interior design studios across Rajasthan.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Frictionless Booking Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#EFEAE0] p-6 sm:p-8 text-[#22201C] border-2 border-[#A9803E]/40 shadow-2xl">
                {submittedRef ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#16261C] text-[#A9803E]">
                      <CheckCircle2 className="size-8" />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-[#A9803E] block">
                      BOOKING CONFIRMED · {submittedRef}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#16261C]">
                      Your Styling Visit is Reserved
                    </h2>
                    <p className="text-sm text-[#22201C]/80 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong>{name}</strong>. Our Udaipur design director will call{" "}
                      <span className="font-mono">{phone}</span> within 2 business hours to confirm your{" "}
                      <strong>{visitWindow}</strong> appointment in <strong>{area}</strong>.
                    </p>

                    <div className="rounded-xl bg-[#E4DDCE]/70 p-4 text-left text-xs space-y-1.5 border border-[#16261C]/10">
                      <div>
                        <strong className="text-[#16261C]">Property:</strong> {propertyType}
                      </div>
                      {selectedSamples.length > 0 && (
                        <div>
                          <strong className="text-[#16261C]">Samples packed:</strong>{" "}
                          {selectedSamples.join(", ")}
                        </div>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <a
                        href={`https://wa.me/912942428890?text=${whatsappText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-xs font-semibold text-white hover:bg-[#1EBE5D] transition-colors"
                      >
                        <MessageCircle className="size-4" />
                        <span>Share Room Photos on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedRef(null)}
                        className="rounded-lg border border-[#16261C]/20 px-4 py-3 text-xs font-medium text-[#16261C] hover:bg-[#E4DDCE] cursor-pointer"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="visit-website">Website</label>
                      <input
                        id="visit-website"
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <div className="border-b border-[#16261C]/10 pb-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs uppercase tracking-wider text-[#A9803E] font-semibold">
                          Free Sample Preview
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#16261C]/70">
                          <Clock className="size-3 text-[#A9803E]" />
                          Replies in ~2 hrs
                        </span>
                      </div>
                      <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-[#16261C]">
                        Book Your Property Styling Visit
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="visit-name"
                          className="block text-xs uppercase tracking-wider text-[#22201C]/75 mb-1 font-medium"
                        >
                          Your Name *
                        </label>
                        <input
                          id="visit-name"
                          type="text"
                          required
                          maxLength={100}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Ananya Singhania"
                          className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-[#16261C] border border-[#16261C]/20 focus:border-[#A9803E] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="visit-phone"
                          className="block text-xs uppercase tracking-wider text-[#22201C]/75 mb-1 font-medium"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="visit-phone"
                          type="tel"
                          required
                          maxLength={24}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98290 XXXXX"
                          className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-[#16261C] border border-[#16261C]/20 focus:border-[#A9803E] focus:outline-none font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="visit-property"
                          className="block text-xs uppercase tracking-wider text-[#22201C]/75 mb-1 font-medium"
                        >
                          Property Type
                        </label>
                        <select
                          id="visit-property"
                          value={propertyType}
                          onChange={(e) => setPropertyType(e.target.value)}
                          className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-[#16261C] border border-[#16261C]/20 focus:border-[#A9803E] focus:outline-none"
                        >
                          <option>Private Villa / Residence</option>
                          <option>Boutique Hotel / Heritage Haveli</option>
                          <option>Interior Design Studio</option>
                          <option>Fine Dining / Café</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="visit-area"
                          className="block text-xs uppercase tracking-wider text-[#22201C]/75 mb-1 font-medium"
                        >
                          Location in Udaipur
                        </label>
                        <select
                          id="visit-area"
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-[#16261C] border border-[#16261C]/20 focus:border-[#A9803E] focus:outline-none"
                        >
                          <option>Saheli Nagar / Fateh Sagar</option>
                          <option>Lake Pichola / Old City</option>
                          <option>Sukhadia Circle / Badi Road</option>
                          <option>Hiran Magri / Sobhagpura</option>
                          <option>Outside Udaipur (Virtual Sample Preview)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs uppercase tracking-wider text-[#22201C]/75 mb-1.5 font-medium">
                        Preferred Visit Window
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {[
                          "Morning (10:00 – 13:00)",
                          "Afternoon (13:00 – 17:00)",
                          "Evening (17:00 – 20:00)",
                        ].map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setVisitWindow(slot)}
                            className={`rounded-lg border px-2.5 py-2 text-[11px] font-medium transition-colors cursor-pointer ${
                              visitWindow === slot
                                ? "border-[#16261C] bg-[#16261C] text-[#EFEAE0]"
                                : "border-[#16261C]/15 bg-white text-[#22201C]/80 hover:border-[#A9803E]"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="visit-notes"
                        className="block text-xs uppercase tracking-wider text-[#22201C]/75 mb-1 font-medium"
                      >
                        Rooms or Specimens to Preview (Optional)
                      </label>
                      <textarea
                        id="visit-notes"
                        rows={2}
                        maxLength={600}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Sunlit living salon corner, double-height foyer, or courtyard..."
                        className="w-full rounded-lg bg-white px-3.5 py-2 text-sm text-[#16261C] border border-[#16261C]/20 focus:border-[#A9803E] focus:outline-none"
                      />
                    </div>

                    {selectedSamples.length > 0 && (
                      <div className="rounded-xl bg-[#E4DDCE]/75 px-3.5 py-2.5 text-[11px] text-[#16261C] border border-[#16261C]/10">
                        <strong className="font-medium">Selected sample swatches:</strong>{" "}
                        {selectedSamples.join(" · ")}
                      </div>
                    )}

                    {error && (
                      <p className="text-xs font-medium text-red-700" role="alert">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#A9803E] py-3.5 text-sm font-semibold text-white hover:bg-[#8F6A2E] transition-colors flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                    >
                      <Calendar className="size-4" />
                      <span>Book My Free Styling Visit</span>
                      <ArrowRight className="size-4" />
                    </button>

                    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-[#22201C]/65 pt-1">
                      <span>Zero consultation fee</span>
                      <span>·</span>
                      <span>Physical swatches brought to site</span>
                      <span>·</span>
                      <span>No obligation</span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: 3-Step Process */}
        <section className="py-16 px-6 lg:px-12 border-b border-[#16261C]/10 bg-[#EFEAE0]">
          <div className="mx-auto max-w-7xl">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium">
                How It Works
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#16261C]">
                From bare corner to permanent greenery in three effortless steps
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  step: "01",
                  title: "Reserve your free slot",
                  desc: "Share your Udaipur neighbourhood and preferred time window in 30 seconds. Our concierge confirms within 2 business hours.",
                },
                {
                  step: "02",
                  title: "On-site light & swatch preview",
                  desc: "We bring real UV-50+ foliage, limestone, sandstone, and spun brass samples so you can judge scale and colour beside your furniture.",
                },
                {
                  step: "03",
                  title: "Weighted placement & warranty",
                  desc: "Every specimen arrives pre-weighted with river pebbles and felt floor pads—installed cleanly with our 10-year anti-fade guarantee.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-[#E4DDCE]/45 p-7 border border-[#16261C]/10"
                >
                  <span className="font-mono text-xs text-[#A9803E] font-semibold">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-2 font-serif text-xl text-[#16261C]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#22201C]/80 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Choose Samples to Include in Your Visit */}
        <section className="py-16 px-6 lg:px-12 bg-[#EFEAE0]">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
              <div className="max-w-xl">
                <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium">
                  Customise Your Preview Kit
                </span>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#16261C]">
                  Tap the specimens you want us to bring
                </h2>
                <p className="mt-2 text-sm text-[#22201C]/75 font-light">
                  Your selections automatically attach to the booking form above so our stylist packs the right foliage and planter finishes.
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#16261C] hover:text-[#A9803E] cursor-pointer self-start md:self-auto"
              >
                <span>Back to booking form ({selectedSamples.length} selected)</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SAMPLE_SPECIMENS.map((item) => {
                const isSelected = selectedSamples.includes(item.name);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleSample(item.name)}
                    className={`group text-left rounded-2xl p-3 border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#16261C] text-[#EFEAE0] border-[#A9803E] shadow-xl"
                        : "bg-[#E4DDCE]/40 text-[#22201C] border-[#16261C]/12 hover:border-[#A9803E]/60"
                    }`}
                  >
                    <div className="relative h-64 w-full arch-window overflow-hidden bg-[#16261C]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        className={`absolute top-3 right-3 flex size-7 items-center justify-center rounded-full border ${
                          isSelected
                            ? "bg-[#A9803E] border-[#A9803E] text-white"
                            : "bg-[#16261C]/75 border-[#EFEAE0]/30 text-[#EFEAE0]"
                        }`}
                      >
                        <Check className="size-3.5" />
                      </div>
                    </div>
                    <div className="pt-3 px-1">
                      <h3
                        className={`font-serif text-lg ${
                          isSelected ? "text-[#EFEAE0]" : "text-[#16261C]"
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p
                        className={`mt-0.5 text-xs ${
                          isSelected ? "text-[#E4DDCE]/80" : "text-[#22201C]/65"
                        }`}
                      >
                        {item.detail}
                      </p>
                      <span className="mt-2 inline-block text-[11px] font-medium text-[#A9803E]">
                        {isSelected ? "Included in visit preview" : "+ Add to preview kit"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Live Plants vs The Green Room Comparison */}
        <section className="py-16 px-6 lg:px-12 bg-[#16261C] text-[#EFEAE0]">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl mb-10">
              <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
                <Sun className="size-3.5" />
                Why Architects Switch
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#EFEAE0]">
                Built for Rajasthan spaces where live plants struggle
              </h2>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#A9803E]/25 bg-[#1F3327]/70">
              <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#EFEAE0]/10 px-6 py-4 text-xs uppercase tracking-wider font-semibold">
                <div className="md:col-span-4 text-[#A9803E]">Condition</div>
                <div className="md:col-span-4 text-[#E4DDCE]/60 hidden md:block">
                  Live Tropicals
                </div>
                <div className="md:col-span-4 text-[#EFEAE0] hidden md:block">
                  The Green Room Standard
                </div>
              </div>
              <div className="divide-y divide-[#EFEAE0]/10">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.factor}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 px-6 py-5 text-sm items-center"
                  >
                    <div className="md:col-span-4 font-serif text-lg text-[#EFEAE0]">
                      {row.factor}
                    </div>
                    <div className="md:col-span-4 flex items-start gap-2 text-xs text-[#E4DDCE]/70">
                      <X className="size-4 text-red-400 shrink-0 mt-0.5" />
                      <span>{row.live}</span>
                    </div>
                    <div className="md:col-span-4 flex items-start gap-2 text-xs text-[#EFEAE0]">
                      <Check className="size-4 text-[#A9803E] shrink-0 mt-0.5" />
                      <span>{row.greenRoom}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Consultation FAQ & Final CTA */}
        <section className="py-16 px-6 lg:px-12 bg-[#EFEAE0]">
          <div className="mx-auto max-w-5xl space-y-12">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium block">
                Common Questions
              </span>
              <h2 className="mt-2 font-serif text-3xl text-[#16261C]">
                Before your Udaipur consultation
              </h2>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                {CONSULTATION_FAQS.map((item) => (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-[#E4DDCE]/45 p-6 border border-[#16261C]/10"
                  >
                    <h3 className="font-serif text-lg text-[#16261C]">{item.q}</h3>
                    <p className="mt-2 text-xs text-[#22201C]/80 leading-relaxed font-light">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Risk-Reversal CTA */}
            <div className="rounded-3xl bg-[#16261C] p-8 sm:p-10 text-[#EFEAE0] border border-[#A9803E]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-xs text-[#A9803E] uppercase tracking-wider font-medium">
                  <ShieldCheck className="size-4" />
                  <span>10-Year Anti-Fade Guarantee</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-[#EFEAE0]">
                  Ready to preview specimens inside your property?
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#E4DDCE]/80 font-light">
                  Book your complimentary Udaipur visit or visit our showroom at 7 Saheli Nagar, Near Fatehsagar Lake Road.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="rounded-xl bg-[#A9803E] px-6 py-3.5 text-xs font-semibold text-white hover:bg-[#8F6A2E] transition-colors cursor-pointer"
                >
                  Book My Free Visit
                </button>
                <a
                  href={`https://wa.me/912942428890?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-xs font-semibold text-white hover:bg-[#1EBE5D] transition-colors"
                >
                  <MessageCircle className="size-4" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Landing Footer */}
      <footer className="border-t border-[#16261C]/10 bg-[#E4DDCE]/40 py-8 px-6 lg:px-12 text-xs text-[#22201C]/75">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <strong className="font-serif text-sm text-[#16261C]">The Green Room</strong>
            <span>7 Saheli Nagar, Udaipur 313001</span>
            <a href="tel:+912942428890" className="inline-flex items-center gap-1 hover:text-[#A9803E]">
              <Phone className="size-3 text-[#A9803E]" />
              +91 294 242 8890
            </a>
          </div>
          <button
            type="button"
            onClick={onNavigateHome}
            className="font-medium text-[#16261C] hover:text-[#A9803E] transition-colors cursor-pointer"
          >
            ← Return to Full Storefront
          </button>
        </div>
      </footer>

      {/* Sticky Mobile Conversion Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#16261C]/15 bg-[#EFEAE0]/95 backdrop-blur-md p-3 flex items-center gap-2.5 md:hidden">
        <a
          href={`https://wa.me/912942428890?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white"
        >
          <MessageCircle className="size-4" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={scrollToForm}
          className="flex-1 rounded-lg bg-[#16261C] py-2.5 text-xs font-semibold text-[#EFEAE0]"
        >
          Book Free Udaipur Visit
        </button>
      </div>
    </div>
  );
};
