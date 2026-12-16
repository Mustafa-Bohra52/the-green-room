import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/src/data/mockData";
import { cn } from "@/src/lib/utils";

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="relative w-full bg-[#EFEAE0] py-20 px-6 lg:px-12 text-[#22201C] border-t border-[#16261C]/10"
    >
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
            <HelpCircle className="size-3.5" />
            Frequently Asked Questions
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#16261C]">
            Materials, UV testing &amp; Udaipur showroom guide
          </h2>
          <p className="mt-2 text-sm text-[#22201C]/80 leading-relaxed font-light">
            Everything homeowners, hotel operators, and architects ask before specifying UV-shielded greenery and carved stone planters.
          </p>
        </div>

        <div className="divide-y divide-[#16261C]/12 rounded-2xl border border-[#16261C]/12 bg-[#E4DDCE]/35 px-6 sm:px-8">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div key={item.id} className="py-5">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 text-left font-serif text-lg sm:text-xl text-[#16261C] hover:text-[#A9803E] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={cn(
                        "size-5 shrink-0 text-[#A9803E] transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    "overflow-hidden transition-all duration-200",
                    isOpen ? "mt-3 max-h-96 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <p className="text-sm text-[#22201C]/80 leading-relaxed font-light pr-6">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
