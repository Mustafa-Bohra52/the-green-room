import React, { useState } from "react";
import { ArrowDown, Layers, ArrowUpRight, Sparkles } from "lucide-react";
import { LinkBrassSweep } from "@/src/components/ui/skiper-ui/skiper40";
import { Skiper59HeroCraftShowcase } from "@/src/components/ui/skiper-ui/skiper59";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/src/components/ui/dialog";

interface HeroProps {
  onShopClick: () => void;
  onEnquireClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopClick, onEnquireClick }) => {
  const [craftModalOpen, setCraftModalOpen] = useState(false);

  return (
    <section className="relative min-h-screen w-full bg-[#16261C] pt-24 pb-16 px-6 lg:px-12 flex flex-col justify-between overflow-hidden">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -top-40 left-1/4 size-[600px] rounded-full bg-[#1F3327] blur-3xl opacity-60" />
      <div className="pointer-events-none absolute bottom-0 right-10 size-[450px] rounded-full bg-[#A9803E]/10 blur-3xl" />

      {/* Main Hero Container with Asymmetric Editorial Layout */}
      <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
        {/* Left Column: Typography & CTAs & SVG Stroke Plant Reveal */}
        <div className="lg:col-span-6 flex flex-col justify-center text-left">
          {/* Subtle line-art botanical drawing with stroke animation on load */}
          <div className="mb-4 flex items-center gap-3">
            <svg
              className="size-8 text-[#A9803E]"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M20 38V4M20 4C14 10 6 15 6 23C6 29 12 34 20 38M20 4C26 10 34 15 34 23C34 29 28 34 20 38M20 18C15 20 10 24 10 28M20 24C25 26 30 30 30 34"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  strokeDasharray: 200,
                  strokeDashoffset: 0,
                  animation: "drawLeaf 2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
                }}
              />
            </svg>
            <span className="text-xs uppercase tracking-widest text-[#E4DDCE]/70">
              The Green Room · Udaipur
            </span>
          </div>

          {/* Headline: "Rooms that stay in bloom, whatever the season." */}
          <h1
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#EFEAE0] leading-[1.1] tracking-tight"
            style={{ textWrap: "balance" }}
          >
            Rooms that stay in bloom, whatever the climate.
          </h1>

          {/* Positioning statement */}
          <p className="mt-6 text-base sm:text-lg text-[#E4DDCE]/85 leading-relaxed max-w-xl font-light">
            Hospitality-grade artificial greenery and hand-chiseled stone planters.
            Engineered to endure Udaipur’s desert sun, dry dust, and high architectural ceilings without wilting or shedding.
          </p>

          {/* Two primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <LinkBrassSweep
              onClick={onShopClick}
              variant="filled"
              className="rounded-md bg-[#A9803E] text-white hover:text-white"
            >
              <span>Shop the collection</span>
              <ArrowDown className="size-4" />
            </LinkBrassSweep>

            <button
              onClick={onEnquireClick}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium tracking-wide text-[#EFEAE0] border border-[#EFEAE0]/30 rounded-md hover:border-[#A9803E] hover:text-[#A9803E] transition-colors"
            >
              <span>Enquire for your property</span>
              <ArrowUpRight className="size-4" />
            </button>
          </div>

          {/* Interactive Skiper 59 Craft Inspector Trigger */}
          <div className="mt-10 pt-6 border-t border-[#EFEAE0]/15 flex items-center justify-between">
            <button
              onClick={() => setCraftModalOpen(true)}
              className="inline-flex items-center gap-2 text-xs text-[#A9803E] hover:text-[#EFEAE0] transition-colors group"
            >
              <Layers className="size-4 group-hover:rotate-12 transition-transform" />
              <span className="underline underline-offset-4 font-medium">
                Inspect botanical anatomy & sun-shield core
              </span>
            </button>

            <span className="text-xs text-[#E4DDCE]/60">
              Tested for 48°C heat
            </span>
          </div>
        </div>

        {/* Right Column: Signature Jharokha Arched Frame with Styled Interior */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-lg">
            {/* Architectural Arched Jharokha Window */}
            <div className="relative h-[480px] sm:h-[580px] w-full arch-window border-4 border-[#A9803E]/40 shadow-2xl bg-[#1F3327] overflow-hidden">
              <img
                src="/plants/post_1_1_1.png"
                alt="Architectural salon in Udaipur with grand arched jharokha window styled with The Aravali Fiddle Leaf Fig in chiseled limestone"
                fetchPriority="high"
                decoding="sync"
                className="h-full w-full object-cover object-center scale-105 transition-transform duration-1000 ease-out hover:scale-100"
                referrerPolicy="no-referrer"
              />

              {/* Natural light vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#16261C]/90 via-transparent to-black/20" />

              {/* In-scene editorial badge */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#EFEAE0] backdrop-blur-md bg-[#16261C]/75 p-4 rounded-xl border border-[#A9803E]/30">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#A9803E]">
                    Lake Pichola Residence
                  </div>
                  <div className="font-serif text-lg text-[#EFEAE0]">
                    The Aravali Fig & Fluted Stone
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-[#E4DDCE]/80 block">Sun test verified</span>
                  <span className="font-mono text-xs text-[#A9803E]">3.5 Years Zero Fade</span>
                </div>
              </div>
            </div>

            {/* Subtle decorative arch silhouette outline behind */}
            <div className="pointer-events-none absolute -bottom-3 -right-3 h-[480px] sm:h-[580px] w-full arch-window border border-[#A9803E]/20 -z-10" />
          </div>
        </div>
      </div>

      {/* Bottom Proof Micro-Bar */}
      <div className="relative z-10 mx-auto max-w-7xl w-full pt-8 flex items-center justify-between text-xs text-[#E4DDCE]/60 border-t border-[#EFEAE0]/10">
        <div>Furnishing luxury hotels, heritage villas, and design studios</div>
        <div className="flex items-center gap-1 text-[#A9803E]">
          <Sparkles className="size-3.5" />
          <span>Hand-weighted in Rajasthan</span>
        </div>
      </div>

      {/* Skiper 59 Craft Breakdown Dialog */}
      <Dialog open={craftModalOpen} onOpenChange={setCraftModalOpen}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none shadow-none">
          <DialogHeader className="sr-only">
            <DialogTitle>Anatomy of Rajasthan-Tested Greenery</DialogTitle>
            <DialogDescription>
              Detailed botanical engineering specification of artificial plants.
            </DialogDescription>
          </DialogHeader>
          <Skiper59HeroCraftShowcase />
        </DialogContent>
      </Dialog>

      <style>{`
        @keyframes drawLeaf {
          0% {
            stroke-dashoffset: 200;
            opacity: 0.2;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
};
