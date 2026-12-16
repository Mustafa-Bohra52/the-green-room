import React, { useState } from "react";
import { Plus, BookmarkCheck, Check, Sparkles } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/src/components/ui/popover";
import { HOTSPOTS_DATA, PRODUCTS } from "@/src/data/mockData";
import { useEnquiry } from "@/src/context/EnquiryContext";

export const ShopTheRoom: React.FC = () => {
  const { addItem } = useEnquiry();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAddHotspot = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) {
      addItem(product, 1);
      setAddedId(productId);
      setTimeout(() => setAddedId(null), 2000);
    }
  };

  return (
    <section className="relative w-full bg-[#1F3327] py-20 px-6 lg:px-12 text-[#EFEAE0]">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 max-w-2xl">
          <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
            <Sparkles className="size-3.5" />
            Interactive Scene
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#EFEAE0]">
            Explore the styled salon
          </h2>
          <p className="mt-2 text-sm text-[#E4DDCE]/80 leading-relaxed font-light">
            Every specimen in this sunlit Udaipur salon is crafted to furnish your own property. Tap the brass pins to inspect foliage details and add pieces to your enquiry shortlist.
          </p>
        </div>

        {/* Lifestyle Scene with Interactive Hotspots */}
        <div className="relative h-[480px] sm:h-[620px] w-full arch-window overflow-hidden border-2 border-[#A9803E]/40 shadow-2xl bg-[#16261C]">
          <img
            src="/plants/post_1_1_1.png"
            alt="Sunlit salon styled by The Green Room with Architectural Foxtail Grass in limestone vessel and console foliage"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
            referrerPolicy="no-referrer"
          />

          {/* Soft vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#16261C]/80 via-transparent to-black/30 pointer-events-none" />

          {/* Hotspots */}
          {HOTSPOTS_DATA.map((hotspot) => {
            const product = PRODUCTS.find((p) => p.id === hotspot.productId);
            if (!product) return null;

            return (
              <div
                key={hotspot.id}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                style={{ top: `${hotspot.top}%`, left: `${hotspot.left}%` }}
              >
                <Popover>
                  <PopoverTrigger asChild>
                    <button
                      aria-label={`Inspect ${hotspot.title}`}
                      className="group relative flex size-9 items-center justify-center rounded-full bg-[#16261C]/90 text-[#A9803E] border-2 border-[#A9803E] shadow-xl backdrop-blur-md transition-transform hover:scale-125 focus:outline-none focus:ring-2 focus:ring-[#A9803E]"
                    >
                      <Plus className="size-4 transition-transform group-hover:rotate-45" />
                      <span className="absolute -inset-1.5 rounded-full border border-[#A9803E]/50 animate-ping opacity-75" />
                    </button>
                  </PopoverTrigger>

                  <PopoverContent
                    side="top"
                    align="center"
                    className="w-80 rounded-2xl bg-[#EFEAE0] p-4 text-[#22201C] border border-[#16261C]/20 shadow-2xl"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#A9803E] font-medium block">
                          Featured In Scene
                        </span>
                        <h3 className="font-serif text-base font-semibold text-[#16261C]">
                          {product.name}
                        </h3>
                      </div>
                      <span className="rounded-md bg-[#16261C]/10 px-2 py-0.5 text-[10px] font-mono text-[#16261C] shrink-0">
                        {product.sunRating}
                      </span>
                    </div>

                    <div className="mt-2 text-xs text-[#22201C]/75 line-clamp-2">
                      {hotspot.description}
                    </div>

                    <div className="mt-2.5 rounded-md bg-[#E4DDCE]/70 px-2.5 py-1 text-[11px] text-[#22201C]/80">
                      Vessel: {product.planter}
                    </div>

                    <div className="mt-3 pt-3 border-t border-[#16261C]/10 flex items-center justify-between">
                      <span className="text-[11px] text-[#A9803E] font-medium">
                        {product.height}
                      </span>
                      <button
                        onClick={() => handleAddHotspot(product.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#16261C] px-3.5 py-1.5 text-xs font-medium text-[#EFEAE0] hover:bg-[#A9803E] hover:text-white transition-colors"
                      >
                        {addedId === product.id ? (
                          <>
                            <Check className="size-3.5 text-white" />
                            <span>Shortlisted</span>
                          </>
                        ) : (
                          <>
                            <BookmarkCheck className="size-3.5" />
                            <span>Add to shortlist</span>
                          </>
                        )}
                      </button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            );
          })}

          {/* Bottom Scene Legend */}
          <div className="absolute bottom-6 left-6 rounded-xl bg-[#16261C]/85 px-4 py-2.5 text-xs text-[#EFEAE0] backdrop-blur-md border border-[#A9803E]/30 hidden sm:flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#A9803E]" />
            <span>The Green Room Styled Salon · Udaipur</span>
          </div>
        </div>
      </div>
    </section>
  );
};
