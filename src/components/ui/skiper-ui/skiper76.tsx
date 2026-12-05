import React, { useState, useRef } from "react";
import { Search, ShieldCheck, SunMedium } from "lucide-react";
import { cn } from "@/src/lib/utils";

/**
 * Skiper 76 — Botanical Image with Micro Close-Up Loupe
 * Adapted from @skiper-ui/skiper76 for The Green Room
 * Allows detailed inspection of leaf veins, UV coating, and artificial botanical craftsmanship.
 */

interface Skiper76Props {
  image: string;
  zoomImage?: string;
  title: string;
  botanicalSpecs: {
    leafMaterial: string;
    uvRating: string;
    sunExposureTested: string;
    stemStructure: string;
  };
  className?: string;
}

export const Skiper76PlantCloseUp: React.FC<Skiper76Props> = ({
  image,
  zoomImage,
  title,
  botanicalSpecs,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showLoupe, setShowLoupe] = useState(false);
  const [loupePos, setLoupePos] = useState({ x: 50, y: 50 }); // percentages
  const [mouseCoord, setMouseCoord] = useState({ x: 0, y: 0 }); // px

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPercent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const yPercent = Math.max(0, Math.min(100, (y / rect.height) * 100));

    setMouseCoord({ x, y });
    setLoupePos({ x: xPercent, y: yPercent });
  };

  const highResSource = zoomImage || image;

  return (
    <div className={cn("flex flex-col lg:flex-row gap-6 items-stretch", className)}>
      {/* Main Image with Interactive Loupe */}
      <div
        ref={containerRef}
        onMouseEnter={() => setShowLoupe(true)}
        onMouseLeave={() => setShowLoupe(false)}
        onMouseMove={handleMouseMove}
        className="relative h-[420px] w-full lg:w-3/5 overflow-hidden arch-window bg-[#16261C] border border-[#16261C]/20 shadow-md cursor-crosshair select-none"
      >
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover object-center"
          referrerPolicy="no-referrer"
        />

        {/* Ambient Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16261C]/50 via-transparent to-transparent" />

        {/* Floating instruction pill */}
        <div className="pointer-events-none absolute bottom-4 left-4 z-10 flex items-center gap-2 rounded-full bg-[#16261C]/80 px-3 py-1.5 text-xs text-[#EFEAE0] backdrop-blur-md border border-[#A9803E]/30">
          <Search className="size-3.5 text-[#A9803E]" />
          <span>Hover to inspect foliage texture & botanical vein grain</span>
        </div>

        {/* Loupe Circle Follower */}
        {showLoupe && (
          <div
            className="pointer-events-none absolute size-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#A9803E] shadow-2xl overflow-hidden hidden md:block"
            style={{
              left: `${mouseCoord.x}px`,
              top: `${mouseCoord.y}px`,
              boxShadow: "0 0 0 4px rgba(22, 38, 28, 0.4), 0 20px 25px -5px rgba(0, 0, 0, 0.5)",
            }}
          >
            <div
              className="absolute h-[800px] w-[800px]"
              style={{
                backgroundImage: `url(${highResSource})`,
                backgroundSize: "800px 800px",
                backgroundPosition: `${-loupePos.x * 6 + 72}px ${-loupePos.y * 6 + 72}px`,
              }}
            />
            {/* Center crosshair */}
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
              <div className="h-full w-[1px] bg-[#A9803E]" />
              <div className="absolute h-[1px] w-full bg-[#A9803E]" />
            </div>
          </div>
        )}
      </div>

      {/* Craftsmanship & Sun-Test Specs Panel */}
      <div className="flex flex-1 flex-col justify-between rounded-2xl bg-[#E4DDCE]/60 p-6 border border-[#16261C]/10">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#A9803E]">
            <ShieldCheck className="size-4" />
            <span>Botanical Engineering Inspection</span>
          </div>
          <h4 className="mt-1 font-serif text-2xl text-[#16261C]">{title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-[#22201C]/80">
            Every frond and branch is precision-cast with UV-stabilized polymer matrix. Unlike organic houseplants that scorch under Rajasthan’s midday heat, our foliage retains its deep natural chlorophyll lustre for decades.
          </p>
        </div>

        <div className="my-4 divide-y divide-[#16261C]/10 text-xs">
          <div className="flex justify-between py-2.5">
            <span className="text-[#22201C]/70">Foliage Membrane</span>
            <span className="font-medium text-[#16261C]">{botanicalSpecs.leafMaterial}</span>
          </div>
          <div className="flex justify-between py-2.5">
            <span className="text-[#22201C]/70">UV Shield Matrix</span>
            <span className="font-medium text-[#16261C]">{botanicalSpecs.uvRating}</span>
          </div>
          <div className="flex justify-between py-2.5">
            <span className="text-[#22201C]/70">Udaipur Climate Test</span>
            <span className="font-medium text-[#A9803E]">{botanicalSpecs.sunExposureTested}</span>
          </div>
          <div className="flex justify-between py-2.5">
            <span className="text-[#22201C]/70">Internal Armature</span>
            <span className="font-medium text-[#16261C]">{botanicalSpecs.stemStructure}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl bg-[#16261C] p-3 text-xs text-[#EFEAE0]">
          <SunMedium className="size-5 shrink-0 text-[#A9803E]" />
          <span>Zero discoloration observed across 2,400+ hours of continuous rooftop exposure test in Saheli Nagar.</span>
        </div>
      </div>
    </div>
  );
};
