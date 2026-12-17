/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import { EnquiryProvider } from "@/src/context/EnquiryContext";
import { LeafCursor } from "@/src/components/common/LeafCursor";
import { Navbar } from "@/src/components/common/Navbar";
import { Hero } from "@/src/components/sections/Hero";
import { ProofStrip } from "@/src/components/sections/ProofStrip";
import { Story } from "@/src/components/sections/Story";
import { ScrollDrivenRoom } from "@/src/components/sections/ScrollDrivenRoom";
import { ShopByRoom } from "@/src/components/sections/ShopByRoom";
import { ShopTheRoom } from "@/src/components/sections/ShopTheRoom";
import { Guarantee } from "@/src/components/sections/Guarantee";
import { ProductGrid } from "@/src/components/sections/ProductGrid";
import { HotelsAndStudios } from "@/src/components/sections/HotelsAndStudios";
import { InstagramFeed } from "@/src/components/sections/InstagramFeed";
import { Journal } from "@/src/components/sections/Journal";
import { FaqSection } from "@/src/components/sections/FaqSection";
import { ConsultationLandingPage } from "@/src/components/pages/ConsultationLandingPage";
import { Footer } from "@/src/components/common/Footer";
import { EnquiryDrawer } from "@/src/components/enquiry/EnquiryDrawer";
import { PropertyEnquiryModal } from "@/src/components/common/PropertyEnquiryModal";
import { Custom404Modal } from "@/src/components/common/Custom404Modal";

function isConsultationPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return normalized === "/consultation";
}

export default function App() {
  const [route, setRoute] = useState<"home" | "consultation">(() =>
    typeof window !== "undefined" && isConsultationPath(window.location.pathname)
      ? "consultation"
      : "home"
  );
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [notFoundOpen, setNotFoundOpen] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(isConsultationPath(window.location.pathname) ? "consultation" : "home");
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    document.title =
      route === "consultation"
        ? "Book a Free Udaipur Styling Visit | The Green Room"
        : "The Green Room Udaipur | Artificial Plants & Signature Planters";
  }, [route]);

  const navigateTo = (path: "/" | "/consultation") => {
    const target = path === "/consultation" ? "consultation" : "home";
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Smooth Lenis Scroll setup with prefers-reduced-motion check
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 0.85,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.5,
    });

    let animationFrameId: number;
    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }
    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectRoomCategory = (filterCategory: string) => {
    setActiveCategoryFilter(filterCategory);
    scrollToSection("collection");
  };

  if (route === "consultation") {
    return (
      <EnquiryProvider>
        <div className="relative min-h-screen bg-[#EFEAE0] text-[#22201C] font-sans selection:bg-[#A9803E] selection:text-white">
          <LeafCursor />
          <ConsultationLandingPage onNavigateHome={() => navigateTo("/")} />
        </div>
      </EnquiryProvider>
    );
  }

  return (
    <EnquiryProvider>
      <div className="relative min-h-screen bg-[#EFEAE0] text-[#22201C] font-sans selection:bg-[#A9803E] selection:text-white">
        {/* Custom Leaf-Shaped Cursor on Desktop */}
        <LeafCursor />

        {/* Sticky Top Bar Contract Navigation */}
        <Navbar
          onOpenEnquiry={() => setEnquiryOpen(true)}
          onNavigateConsultation={() => navigateTo("/consultation")}
        />

        <main id="main-content">
          {/* Section 1: Hero */}
          <Hero
            onShopClick={() => scrollToSection("collection")}
            onEnquireClick={() => navigateTo("/consultation")}
          />

          {/* Section 2: Proof Strip */}
          <ProofStrip />

          {/* Section 3: Story */}
          <Story />

          {/* Section 4: Scroll-driven room (pinned transformation) */}
          <ScrollDrivenRoom />

          {/* Section 5: Shop by room */}
          <ShopByRoom onSelectCategory={handleSelectRoomCategory} />

          {/* Section 6: Shop the room (interactive hotspots with Popover) */}
          <ShopTheRoom />

          {/* Section 7: Guarantee (dark full-bleed section) */}
          <Guarantee />

          {/* Section 8: Product grid (with hover reveal, Dialog quick-view, Skiper 76 close-up) */}
          <ProductGrid initialFilter={activeCategoryFilter} />

          {/* Section 9: Instagram Feed (live post/reel embeds + curated studio fallback) */}
          <InstagramFeed />

          {/* Section 10: For Hotels & Studios (Skiper 73 infinite canvas + quote form) */}
          <HotelsAndStudios />

          {/* Section 11: Journal Preview */}
          <Journal />

          {/* Section 12: FAQ */}
          <FaqSection />
        </main>

        {/* Section 13: Footer */}
        <Footer
          onOpen404={() => setNotFoundOpen(true)}
          onNavigateConsultation={() => navigateTo("/consultation")}
        />

        {/* Slide-in Sheet Enquiry Shortlist Drawer */}
        <EnquiryDrawer />

        {/* Property Enquiry Modal */}
        <PropertyEnquiryModal
          open={enquiryOpen}
          onOpenChange={setEnquiryOpen}
        />

        {/* Custom 404 Modal */}
        <Custom404Modal
          open={notFoundOpen}
          onOpenChange={setNotFoundOpen}
          onReturnHome={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      </div>
    </EnquiryProvider>
  );
}
