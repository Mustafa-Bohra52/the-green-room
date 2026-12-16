import React, { useRef } from "react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { ROOM_CATEGORIES, RoomCategory } from "@/src/data/mockData";
import { cn } from "@/src/lib/utils";

interface ShopByRoomProps {
  onSelectCategory: (categoryId: string) => void;
}

export const ShopByRoom: React.FC<ShopByRoomProps> = ({ onSelectCategory }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const offset = direction === "left" ? -360 : 360;
    scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section className="relative w-full bg-[#EFEAE0] py-20 px-6 lg:px-12 text-[#22201C] overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Header with Left-Aligned Editorial Text & Scroller Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
              <Compass className="size-3.5" />
              Architectural Context
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#16261C]">
              Curated by room &amp; setting
            </h2>
            <p className="mt-2 text-sm text-[#22201C]/80 leading-relaxed font-light">
              Each space in Rajasthan has its own light, breeze, and stone palette. Browse collections curated for specific architectural contexts.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="flex size-11 items-center justify-center rounded-full border border-[#16261C]/20 bg-transparent text-[#16261C] hover:bg-[#16261C] hover:text-[#EFEAE0] transition-colors"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="flex size-11 items-center justify-center rounded-full border border-[#16261C]/20 bg-transparent text-[#16261C] hover:bg-[#16261C] hover:text-[#EFEAE0] transition-colors"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroller of Arched Cards */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory focus:outline-none"
          tabIndex={0}
        >
          {ROOM_CATEGORIES.map((category) => (
            <div
              key={category.id}
              onClick={() => onSelectCategory(category.filterCategory)}
              className="group relative flex-none w-[280px] sm:w-[320px] snap-start cursor-pointer select-none"
            >
              {/* Arched Jharokha Image Container */}
              <div className="relative h-[380px] sm:h-[420px] w-full arch-window border-2 border-[#16261C]/15 bg-[#1F3327] overflow-hidden transition-all duration-500 group-hover:border-[#A9803E] group-hover:shadow-xl">
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                {/* Subtle gradient scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#16261C]/90 via-[#16261C]/20 to-transparent" />

                {/* Bottom Content */}
                <div className="absolute bottom-5 left-5 right-5 text-[#EFEAE0]">
                  <span className="text-[11px] uppercase tracking-wider text-[#A9803E] block">
                    {category.count}
                  </span>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl text-[#EFEAE0] group-hover:text-[#A9803E] transition-colors">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#E4DDCE]/80 line-clamp-2 font-light">
                    {category.subtitle}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#A9803E] group-hover:underline">
                    <span>View curated collection</span>
                    <ArrowRight className="size-3" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
