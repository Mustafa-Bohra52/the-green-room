import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, Sparkles, Check, RotateCcw } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface Stage {
  id: number;
  label: string;
  headline: string;
  description: string;
  plantAdded: string;
  image: string;
  badgeText: string;
}

const STAGES: Stage[] = [
  {
    id: 0,
    label: "01. Architectural Daylight",
    headline: "Airy movement by sheer windows",
    description:
      "Feathery chartreuse plumes soften tall sunlit glazing without obstructing natural views.",
    plantAdded: "Architectural Foxtail Grass in Limestone",
    image: "/plants/post_1_1_1.png",
    badgeText: "Foxtail Grass anchored in Limestone",
  },
  {
    id: 1,
    label: "02. The Anchor Canopy",
    headline: "Signature Ficus placed for height",
    description:
      "A 2.3m emerald Ficus commands tall stone masonry walls with natural multi-branch poise.",
    plantAdded: "The Signature Ficus Tree",
    image: "/plants/post_4_1_3.png",
    badgeText: "2.3m Signature Ficus Tree",
  },
  {
    id: 2,
    label: "03. Textural Contrast",
    headline: "Broad tropical leaves against timber",
    description:
      "Glossy Alocasia and variegated Dieffenbachia introduce lush depth beside walnut and oak furnishings.",
    plantAdded: "Broad-Leaf Alocasia in Sandstone",
    image: "/plants/post_4_1_1.png",
    badgeText: "Broad-Leaf Alocasia in Sandstone",
  },
  {
    id: 3,
    label: "04. Sculptural Pedestals",
    headline: "Bird of Paradise in spun brass",
    description:
      "Hand-spun brushed brass bowls elevate bold tropical fronds atop fluted cream plinths.",
    plantAdded: "Bird of Paradise in Spun Brass",
    image: "/plants/product_statement_1.jpg",
    badgeText: "Spun Brass Bowl on Fluted Plinth",
  },
  {
    id: 4,
    label: "05. The Green Room Sanctuary",
    headline: "A room that stays in permanent bloom",
    description:
      "Sculptural Monstera Deliciosa in brushed brass—zero wilting, zero watering, zero maintenance.",
    plantAdded: "Monstera Deliciosa in Spun Brass",
    image: "/plants/product_statement_2.jpg",
    badgeText: "Permanent Sanctuary · Zero Watering",
  },
];

export const ScrollDrivenRoom: React.FC = () => {
  const [currentStage, setCurrentStage] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isManual, setIsManual] = useState(false);

  // Sync with scroll position when inside the section
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (isManual) return;
      if (!sectionRef.current) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!sectionRef.current) {
            ticking = false;
            return;
          }
          const rect = sectionRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;

          // When the section is in view
          if (rect.top <= windowHeight * 0.3 && rect.bottom >= windowHeight * 0.3) {
            const totalTravel = rect.height - windowHeight;
            if (totalTravel > 0) {
              const scrolledInto = Math.max(0, -rect.top + windowHeight * 0.2);
              const progress = Math.min(1, Math.max(0, scrolledInto / totalTravel));
              const stageIndex = Math.min(
                STAGES.length - 1,
                Math.floor(progress * STAGES.length)
              );
              setCurrentStage((prev) => (prev !== stageIndex ? stageIndex : prev));
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isManual]);

  const active = STAGES[currentStage];

  return (
    <section
      id="room-experience"
      ref={sectionRef}
      className="relative min-h-[160vh] bg-[#16261C] text-[#EFEAE0] py-20 px-6 lg:px-12"
    >
      {/* Sticky Inner Container */}
      <div className="sticky top-20 mx-auto max-w-7xl pt-4">
        {/* Quiet Section Introduction */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#EFEAE0]/15 pb-6 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
              <Sparkles className="size-3.5" />
              The Transformation
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#EFEAE0]">
              Watch a room come alive, piece by piece.
            </h2>
          </div>
          <div className="text-xs text-[#E4DDCE]/70 max-w-xs">
            Scroll down or use the chapter scrubbers below to witness how architectural greenery transforms quiet spaces.
          </div>
        </div>

        {/* The Interactive Room Canvas */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Visual Showcase: Layered Styled Room */}
          <div className="lg:col-span-8">
            <div className="relative h-[380px] sm:h-[500px] w-full arch-window overflow-hidden border-2 border-[#A9803E]/30 bg-[#1F3327] shadow-2xl">
              {STAGES.map((stage) => (
                <img
                  key={stage.id}
                  src={stage.image}
                  alt={`${stage.plantAdded} — The Green Room Udaipur styling showcase`}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out",
                    currentStage === stage.id ? "opacity-100" : "opacity-0 pointer-events-none"
                  )}
                  referrerPolicy="no-referrer"
                />
              ))}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16261C]/75 via-transparent to-black/15" />

              {/* Active Stage Callout */}
              <div className="absolute bottom-6 left-6 right-6 sm:right-auto flex items-center gap-3 bg-[#16261C]/90 px-4 py-3 rounded-xl border border-[#A9803E]/40 backdrop-blur-md">
                {currentStage === STAGES.length - 1 ? (
                  <Check className="size-4 text-[#A9803E] shrink-0" />
                ) : (
                  <div className="size-2.5 rounded-full bg-[#A9803E] animate-ping shrink-0" />
                )}
                <div className="text-xs">
                  <span className="text-[#A9803E] block font-mono">
                    {active.label.toUpperCase()}
                  </span>
                  <span className="font-serif text-[#EFEAE0]">{active.badgeText}</span>
                </div>
              </div>

              {/* Progress counter pill */}
              <div className="absolute top-4 right-4 rounded-lg bg-[#16261C]/80 px-3 py-1.5 text-xs text-[#E4DDCE] border border-[#A9803E]/20 backdrop-blur-sm font-mono">
                {currentStage + 1} / {STAGES.length}
              </div>
            </div>
          </div>

          {/* Editorial Step Information & Interactive Scrubber */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-6">
            <div className="rounded-2xl bg-[#1F3327] p-6 sm:p-8 border border-[#A9803E]/20">
              <span className="font-mono text-xs text-[#A9803E] uppercase tracking-wider block">
                {active.label}
              </span>
              <h3 className="mt-2 font-serif text-2xl text-[#EFEAE0]">
                {active.headline}
              </h3>
              <p className="mt-3 text-sm text-[#E4DDCE]/85 leading-relaxed font-light">
                {active.description}
              </p>

              <div className="mt-6 pt-4 border-t border-[#EFEAE0]/15">
                <span className="text-[11px] uppercase tracking-wider text-[#E4DDCE]/60 block">
                  Botanical Specimen
                </span>
                <span className="mt-0.5 text-sm font-medium text-[#A9803E] block">
                  {active.plantAdded}
                </span>
              </div>
            </div>

            {/* Scrubber Buttons */}
            <div className="flex flex-col gap-2">
              <div className="text-xs text-[#E4DDCE]/60 mb-1">Jump to layer:</div>
              <div className="grid grid-cols-5 gap-2">
                {STAGES.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setIsManual(true);
                      setCurrentStage(idx);
                    }}
                    className={cn(
                      "py-2 rounded-lg text-xs font-medium transition-all text-center border",
                      currentStage === idx
                        ? "bg-[#A9803E] text-white border-[#A9803E] shadow-md"
                        : "bg-[#1F3327] text-[#E4DDCE]/80 border-transparent hover:border-[#A9803E]/40"
                    )}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
              {isManual && (
                <button
                  onClick={() => setIsManual(false)}
                  className="mt-2 text-xs text-[#A9803E] hover:underline flex items-center gap-1 self-start"
                >
                  <RotateCcw className="size-3" />
                  <span>Resume scroll-based scrub</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
