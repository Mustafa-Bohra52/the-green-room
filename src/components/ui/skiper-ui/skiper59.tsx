import React, { useState } from "react";
import { Sparkles, Layers, CheckCircle2, ChevronRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

/**
 * Skiper 59 — Botanical Creation & Craft Anatomy
 * Interactive layered breakdown showcasing how The Green Room engineers artificial greenery.
 * Engineered for Udaipur's 48°C summer heat, UV rays, and arid dust.
 */

interface CraftStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string;
  highlight: string;
}

const CRAFT_LAYERS: CraftStep[] = [
  {
    step: "01",
    title: "Mewar Sandstone & Aged Brass Foundation",
    subtitle: "Weighted for architectural presence and cross-breeze stability",
    description:
      "Hand-chiseled local limestone and spun antique brass planters. Heavy-weighted bases ensure zero tipping on breezy palace courtyards and terrace verandas.",
    specs: "Base weight: 14kg–28kg · Non-scratch cork underside",
    highlight: "Architectural Weighted Core",
  },
  {
    step: "02",
    title: "Rust-Proof Tempered Steel Armature",
    subtitle: "Infinite shapeability with zero structural fatigue",
    description:
      "Each main trunk and branching frond contains a flexible yet rigid tempered steel core. Interior stylists can customize canopy spread to fit precise room alcoves.",
    specs: "316 Marine-grade steel · 360° bend retention",
    highlight: "Custom Canopy Articulation",
  },
  {
    step: "03",
    title: "Hand-Painted Organic Bark & Lignin Texturing",
    subtitle: "Tactile natural trunk molds taken from live specimens",
    description:
      "Stems are hand-flocked with natural cellulose, real dried moss accents, and non-repeating bark striations so no two trees share identical grain.",
    specs: "Real botanical molds · Hand-pigmented in Jaipur & Udaipur",
    highlight: "Zero Repetitive Moulding",
  },
  {
    step: "04",
    title: "UV-50+ SunShield Polymer Foliage",
    subtitle: "Guaranteed against yellowing, brittleness, and fading",
    description:
      "Silicone-infused polymers molded from living tropical specimens. Pigments are embedded within the molecular resin rather than spray-coated on top.",
    specs: "Tested up to 52°C · Anti-static dust-repellent finish",
    highlight: "Rajasthan Sun Tested",
  },
];

export const Skiper59HeroCraftShowcase: React.FC<{ className?: string }> = ({
  className,
}) => {
  const [activeLayer, setActiveLayer] = useState(0);
  const current = CRAFT_LAYERS[activeLayer];

  return (
    <div
      className={cn(
        "relative rounded-3xl bg-[#1F3327] p-6 lg:p-10 text-[#EFEAE0] border border-[#A9803E]/30 overflow-hidden shadow-2xl",
        className
      )}
    >
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-[#A9803E]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 size-96 rounded-full bg-[#16261C] blur-2xl" />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between border-b border-[#EFEAE0]/15 pb-6 gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#A9803E] flex items-center gap-1.5 font-medium">
            <Sparkles className="size-3.5" />
            Engineering & Botanical Craft
          </span>
          <h3 className="mt-2 font-serif text-2xl lg:text-3xl text-[#EFEAE0]">
            The Anatomy of Rajasthan-Tested Greenery
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#E4DDCE]/80">
          <Layers className="size-4 text-[#A9803E]" />
          <span>Interactive layer exploration (Click to inspect)</span>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Layer Selector Tabs */}
        <div className="lg:col-span-5 flex flex-col gap-2.5">
          {CRAFT_LAYERS.map((layer, index) => {
            const isActive = activeLayer === index;
            return (
              <button
                key={layer.step}
                onClick={() => setActiveLayer(index)}
                className={cn(
                  "group flex items-start gap-4 rounded-xl p-3.5 text-left transition-all duration-300 border",
                  isActive
                    ? "bg-[#16261C] border-[#A9803E] shadow-lg translate-x-1"
                    : "bg-[#16261C]/40 border-transparent hover:bg-[#16261C]/80 hover:border-[#EFEAE0]/15"
                )}
              >
                <span
                  className={cn(
                    "font-serif text-sm font-semibold transition-colors mt-0.5",
                    isActive ? "text-[#A9803E]" : "text-[#E4DDCE]/50 group-hover:text-[#EFEAE0]"
                  )}
                >
                  {layer.step}
                </span>
                <div className="flex-1">
                  <div
                    className={cn(
                      "text-sm font-medium transition-colors",
                      isActive ? "text-[#EFEAE0]" : "text-[#E4DDCE]/80"
                    )}
                  >
                    {layer.title}
                  </div>
                  <div className="text-xs text-[#E4DDCE]/60 line-clamp-1 mt-0.5">
                    {layer.highlight}
                  </div>
                </div>
                <ChevronRight
                  className={cn(
                    "size-4 shrink-0 transition-all self-center",
                    isActive
                      ? "text-[#A9803E] translate-x-0 opacity-100"
                      : "opacity-0 -translate-x-1"
                  )}
                />
              </button>
            );
          })}
        </div>

        {/* Visual Layer Blueprint & Detailed Explanation */}
        <div className="lg:col-span-7 rounded-2xl bg-[#16261C] p-6 lg:p-8 border border-[#A9803E]/20 relative min-h-[300px] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-[#A9803E] mb-3 font-mono">
              <span>LAYER SPECIFICATION // 0{activeLayer + 1} OF 04</span>
              <span className="rounded-full bg-[#A9803E]/20 px-2 py-0.5 text-[11px] font-sans">
                {current.highlight}
              </span>
            </div>

            <h4 className="font-serif text-2xl text-[#EFEAE0]">{current.title}</h4>
            <p className="mt-1 text-xs text-[#A9803E] tracking-wide">{current.subtitle}</p>

            <p className="mt-4 text-sm leading-relaxed text-[#E4DDCE]/85">
              {current.description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#EFEAE0]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-[#E4DDCE]/90">
              <CheckCircle2 className="size-4 text-[#A9803E]" />
              <span className="font-mono">{current.specs}</span>
            </div>
            <span className="text-[11px] text-[#A9803E] font-medium tracking-wide">
              Crafted for luxury property architects
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
