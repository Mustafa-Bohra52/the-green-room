import React, { useRef, useState, useEffect } from "react";
import { Move, ZoomIn, ExternalLink } from "lucide-react";
import { cn } from "@/src/lib/utils";

/**
 * Skiper 73 — Infinite Canvas Showcase
 * Recreated with GSAP / Touch / Pointer physics
 * Used in: "For Hotels & Studios" / Past Installs Gallery
 */

export interface CanvasItem {
  id: string;
  title: string;
  location: string;
  category: string;
  aspect: string;
  image: string;
  tag: string;
}

interface Skiper73Props {
  items: CanvasItem[];
  onSelectItem?: (item: CanvasItem) => void;
  className?: string;
}

export const Skiper73InfiniteCanvas: React.FC<Skiper73Props> = ({
  items,
  onSelectItem,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: -120, y: -80 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, initialX: 0, initialY: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      initialX: position.x,
      initialY: position.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    // Bound the drag comfortably
    const newX = Math.min(100, Math.max(-600, dragStart.current.initialX + dx));
    const newY = Math.min(100, Math.max(-450, dragStart.current.initialY + dy));
    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    const step = 40;
    if (e.key === "ArrowLeft") setPosition((p) => ({ ...p, x: Math.min(100, p.x + step) }));
    if (e.key === "ArrowRight") setPosition((p) => ({ ...p, x: Math.max(-600, p.x - step) }));
    if (e.key === "ArrowUp") setPosition((p) => ({ ...p, y: Math.min(100, p.y + step) }));
    if (e.key === "ArrowDown") setPosition((p) => ({ ...p, y: Math.max(-450, p.y - step) }));
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Interactive architectural installations canvas"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={cn(
        "relative h-[560px] w-full cursor-grab overflow-hidden rounded-2xl border border-[#16261C]/15 bg-[#1F3327] select-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-[#A9803E] outline-none",
        className
      )}
    >
      {/* Canvas grid pattern backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(#EFEAE0 1px, transparent 1px), radial-gradient(#EFEAE0 1px, #1F3327 1px)",
          backgroundSize: "32px 32px",
          backgroundPosition: `${position.x % 32}px ${position.y % 32}px`,
        }}
      />

      {/* Floating Canvas World */}
      <div
        className="absolute transition-transform duration-75 ease-out flex gap-8 p-12"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          width: "1600px",
        }}
      >
        <div className="grid grid-cols-3 gap-8 w-full">
          {items.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => onSelectItem?.(item)}
              className={cn(
                "group relative bg-[#16261C] p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl",
                idx % 2 === 0 ? "arch-window" : "rounded-2xl",
                "border border-[#A9803E]/20 hover:border-[#A9803E]/60 cursor-pointer"
              )}
              style={{
                marginTop: idx % 3 === 1 ? "40px" : idx % 3 === 2 ? "15px" : "0",
              }}
            >
              {/* Arched image container */}
              <div className="relative h-64 w-full overflow-hidden bg-[#22201C]">
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.category} botanical installation in ${item.location}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  onError={(e) => {
                    // Styled architectural fallback
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16261C] via-transparent to-transparent opacity-80" />

                <div className="absolute top-3 right-3 rounded-md bg-[#16261C]/80 px-2.5 py-1 text-xs font-medium text-[#A9803E] backdrop-blur-sm border border-[#A9803E]/30">
                  {item.tag}
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-3">
                <span className="text-xs uppercase tracking-wider text-[#E4DDCE]/60">
                  {item.location}
                </span>
                <h4 className="mt-1 font-serif text-lg text-[#EFEAE0] group-hover:text-[#A9803E] transition-colors">
                  {item.title}
                </h4>
                <div className="mt-2 flex items-center justify-between text-xs text-[#E4DDCE]/70">
                  <span>{item.category}</span>
                  <span className="flex items-center gap-1 text-[#A9803E]">
                    Inspect install <ExternalLink className="size-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Canvas UI Controls */}
      <div className="pointer-events-none absolute bottom-4 left-4 z-10 flex items-center gap-2 rounded-full bg-[#16261C]/90 px-4 py-2 text-xs text-[#EFEAE0] backdrop-blur-md border border-[#A9803E]/30">
        <Move className="size-3.5 text-[#A9803E]" />
        <span>Drag canvas to explore Udaipur hospitality projects</span>
      </div>

      <div className="pointer-events-none absolute top-4 right-4 z-10 rounded-lg bg-[#16261C]/80 px-3 py-1.5 text-xs text-[#E4DDCE]/80 backdrop-blur-sm border border-[#A9803E]/20">
        Verified Installs: Udaipur & Lake Pichola
      </div>
    </div>
  );
};
