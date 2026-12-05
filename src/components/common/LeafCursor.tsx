import React, { useEffect, useRef, useState } from "react";

export const LeafCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  // References to keep track of mouse & interpolated follower coordinates
  const mousePos = useRef({ x: -100, y: -100 });
  const followerPos = useRef({ x: -100, y: -100 });
  const dotRef = useRef<HTMLDivElement>(null);
  const leafRef = useRef<HTMLDivElement>(null);
  const animFrameId = useRef<number | null>(null);

  useEffect(() => {
    // Only enable on fine pointer devices (desktop mouse)
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isTouch || prefersReducedMotion) return;

    let lastTargetCheck = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;

      if (!isVisible) {
        setIsVisible(true);
        // Start follower at exact mouse point on first entry to prevent fly-in jitter
        followerPos.current.x = e.clientX;
        followerPos.current.y = e.clientY;
      }

      // Check if hovering clickable interactive targets throttled to avoid micro-stutters
      const now = performance.now();
      if (now - lastTargetCheck > 60) {
        lastTargetCheck = now;
        const target = e.target as HTMLElement | null;
        if (target) {
          const isClickable =
            target.tagName === "BUTTON" ||
            target.tagName === "A" ||
            target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.closest("button") !== null ||
            target.closest("a") !== null ||
            target.closest("[role='button']") !== null;
          setIsPointer(isClickable);
        }
      }
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // High performance RAF loop with linear interpolation (Lerp) for ultra-smooth fluid trailing
    const lerp = (start: number, target: number, factor: number) =>
      start + (target - start) * factor;

    let prevAngle = 0;

    const render = () => {
      const currentX = followerPos.current.x;
      const currentY = followerPos.current.y;
      const targetX = mousePos.current.x;
      const targetY = mousePos.current.y;

      // Smooth physics interpolation (0.16 damping factor for crisp yet organic fluid response)
      const nextX = lerp(currentX, targetX, 0.16);
      const nextY = lerp(currentY, targetY, 0.16);

      followerPos.current.x = nextX;
      followerPos.current.y = nextY;

      // Calculate instantaneous movement vector for subtle organic tilt in travel direction
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const speed = Math.sqrt(dx * dx + dy * dy);

      // Subtle dynamic angle tilt based on velocity direction
      let targetAngle = 0;
      if (speed > 1.5) {
        targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI - 45; // Orient naturally with leaf spine
        // Smooth angle rotation
        prevAngle = lerp(prevAngle, targetAngle, 0.12);
      } else {
        prevAngle = lerp(prevAngle, 0, 0.08);
      }

      // Direct GPU transform manipulation for 120fps/60fps zero-react-render lag
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      if (leafRef.current) {
        leafRef.current.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) rotate(${prevAngle * 0.4}deg)`;
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    animFrameId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Precision Instant Micro-Dot on immediate cursor coordinate */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[10000] -translate-x-1/2 -translate-y-1/2 hidden md:block will-change-transform"
      >
        <div
          className={`rounded-full transition-all duration-200 ${
            isPointer
              ? "size-1.5 bg-[#A9803E] opacity-90 scale-125"
              : "size-1 bg-[#16261C] opacity-60 scale-100"
          }`}
        />
      </div>

      {/* Smooth Fluid Trailing Leaf Companion */}
      <div
        ref={leafRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block will-change-transform"
      >
        <div
          className={`transition-all duration-300 ease-out ${
            isPointer
              ? "scale-125 translate-x-1 translate-y-1"
              : "scale-100 translate-x-0 translate-y-0"
          }`}
        >
          {/* Subtle Brass & Forest Green Leaf Emblem */}
          <div className="relative">
            {/* Ambient aura glow when hovering interactive items */}
            {isPointer && (
              <div className="absolute inset-0 size-8 -translate-x-1 -translate-y-1 rounded-full bg-[#A9803E]/20 blur-sm animate-pulse" />
            )}

            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-md"
            >
              {/* Outer foliage blade */}
              <path
                d="M19.5 4.5C14.5 4.5 6.5 7.5 4.5 15.5C4.2 16.7 5.3 17.8 6.5 17.5C14.5 15.5 17.5 7.5 17.5 2.5"
                fill={isPointer ? "#A9803E" : "#16261C"}
                fillOpacity={isPointer ? "0.9" : "0.78"}
                stroke="#EFEAE0"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              {/* Leaf rib vein */}
              <path
                d="M5.5 16.5L11.5 10.5"
                stroke={isPointer ? "#EFEAE0" : "#A9803E"}
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M8.5 13.5L10 14.5"
                stroke={isPointer ? "#EFEAE0" : "#A9803E"}
                strokeWidth="0.8"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};
