import React from "react";
import { Sun, Droplets, ShieldAlert, Sparkles, Award } from "lucide-react";

export const Guarantee: React.FC = () => {
  return (
    <section
      id="guarantee"
      className="relative w-full bg-[#16261C] py-24 px-6 lg:px-12 text-[#EFEAE0] overflow-hidden border-t border-[#A9803E]/20"
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute -bottom-32 -right-32 size-[500px] rounded-full bg-[#1F3327] blur-3xl opacity-60" />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Headline & Promise */}
          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
              <Award className="size-4" />
              The Udaipur Sun-Test Promise
            </span>

            <h2
              className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#EFEAE0] leading-tight"
              style={{ textWrap: "balance" }}
            >
              No watering. No wilting. No worry.
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#E4DDCE]/85 leading-relaxed font-light">
              Rajasthan tests materials without mercy. Where conventional artificial greenery turns chalky white and snaps after two seasons on an outdoor terrace, The Green Room is engineered for architectural permanence.
            </p>

            <div className="mt-8 rounded-2xl bg-[#1F3327] p-6 border border-[#A9803E]/30">
              <div className="flex items-center gap-3 text-[#A9803E] font-serif text-lg">
                <Sparkles className="size-5 shrink-0" />
                <span>10-Year Udaipur Architectural Warranty</span>
              </div>
              <p className="mt-2 text-xs text-[#E4DDCE]/80 leading-relaxed font-light">
                If your foliage fades by more than 5% or exhibits polymer brittleness under standard direct Udaipur sunlight within a decade, our local concierge will replace the specimen with no questions asked.
              </p>
            </div>
          </div>

          {/* Three Pillar Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#1F3327]/60 p-6 border border-[#EFEAE0]/10 hover:border-[#A9803E]/40 transition-colors">
              <Sun className="size-6 text-[#A9803E]" />
              <h3 className="mt-4 font-serif text-lg text-[#EFEAE0]">
                48°C Heat Chamber Tested
              </h3>
              <p className="mt-2 text-xs text-[#E4DDCE]/75 leading-relaxed">
                Subjected to accelerated heat and direct ultraviolet cycles matching Rajasthan's most extreme dry summer months.
              </p>
            </div>

            <div className="rounded-2xl bg-[#1F3327]/60 p-6 border border-[#EFEAE0]/10 hover:border-[#A9803E]/40 transition-colors">
              <Droplets className="size-6 text-[#A9803E]" />
              <h3 className="mt-4 font-serif text-lg text-[#EFEAE0]">
                Zero Marble Staining
              </h3>
              <p className="mt-2 text-xs text-[#E4DDCE]/75 leading-relaxed">
                No overflow runoff, mineral calcium rings, or root mold that permanently destroys heritage Makrana marble floors.
              </p>
            </div>

            <div className="rounded-2xl bg-[#1F3327]/60 p-6 border border-[#EFEAE0]/10 hover:border-[#A9803E]/40 transition-colors">
              <ShieldAlert className="size-6 text-[#A9803E]" />
              <h3 className="mt-4 font-serif text-lg text-[#EFEAE0]">
                Anti-Static Dust Shield
              </h3>
              <p className="mt-2 text-xs text-[#E4DDCE]/75 leading-relaxed">
                Proprietary molecular coating repels airborne desert silt. A gentle feather dust or damp wipe once a quarter is all it needs.
              </p>
            </div>

            <div className="rounded-2xl bg-[#1F3327]/60 p-6 border border-[#EFEAE0]/10 hover:border-[#A9803E]/40 transition-colors">
              <Award className="size-6 text-[#A9803E]" />
              <h3 className="mt-4 font-serif text-lg text-[#EFEAE0]">
                Mewar Stone Weighting
              </h3>
              <p className="mt-2 text-xs text-[#E4DDCE]/75 leading-relaxed">
                Every specimen comes pre-anchored in heavy, non-tipping hand-carved stone planters with protective felt bases.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
