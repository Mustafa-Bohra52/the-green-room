import React from "react";
import { Link001 } from "@/src/components/ui/skiper-ui/skiper40";

export const Story: React.FC = () => {
  return (
    <section id="story" className="relative w-full bg-[#EFEAE0] py-24 px-6 lg:px-12 text-[#22201C]">
      <div className="mx-auto max-w-7xl">
        {/* Editorial Subtitle / Header */}
        <div className="mb-12 max-w-xl">
          <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium">
            Our Purpose
          </span>
          <h2
            className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#16261C] leading-tight"
            style={{ textWrap: "balance" }}
          >
            We do not sell plants. We furnish architectural properties.
          </h2>
        </div>

        {/* Two-Column Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Human narrative of Udaipur reality */}
          <div className="lg:col-span-6 space-y-6 text-base sm:text-lg text-[#22201C]/85 leading-relaxed font-light">
            <p>
              In Udaipur, greenery is an act of defiance. Between April and July, the midday heat
              frequently crosses 45°C. The dust off the Aravalli hills settles onto foliage, and hard lake water leaves white calcium crusts on ceramic pots within weeks.
            </p>
            <p>
              We watched heritage hotels along Lake Pichola and private villa owners constantly replace scorched Ficus canopies and yellowing indoor tropicals. Rooms designed to look serene were left with brittle stems or drooping leaves whenever a caretaker took a weekend off.
            </p>
            <p>
              The Green Room was started in Udaipur to solve this architectural problem permanently.
            </p>
          </div>

          {/* Right Column: The Hospitality-Grade Standard */}
          <div className="lg:col-span-6 space-y-6 text-base sm:text-lg text-[#22201C]/85 leading-relaxed font-light">
            <p>
              We partner with botanical sculptors to mold lifelike Monstera, Alocasia, Ficus, and Bird of Paradise foliage from mature living specimens, infusing UV-protective polymers straight into the molecular resin.
            </p>
            <p>
              Every tree and sculptural plant is anchored in heavy textured limestone, sandstone, or hand-spun brass vessels topped with smooth river pebbles. No drip trays. No pest spray. No ruined marble or teak flooring from leaking saucers.
            </p>

            <div className="pt-4 flex items-center gap-6">
              <div>
                <span className="font-serif text-3xl text-[#16261C] block tabular-nums">
                  48°C
                </span>
                <span className="text-xs text-[#22201C]/60 uppercase tracking-wider">
                  Continuous heat rating
                </span>
              </div>
              <div className="h-10 w-[1px] bg-[#16261C]/15" />
              <div>
                <span className="font-serif text-3xl text-[#16261C] block tabular-nums">
                  0 L
                </span>
                <span className="text-xs text-[#22201C]/60 uppercase tracking-wider">
                  Groundwater consumed
                </span>
              </div>
            </div>

            <div className="pt-4">
              <Link001 href="#collection" className="font-medium text-[#16261C]">
                Explore our hospitality-grade portfolio
              </Link001>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
