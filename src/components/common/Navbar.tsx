import React, { useState, useEffect } from "react";
import { BookmarkCheck, Menu, X, ArrowUpRight } from "lucide-react";
import { useEnquiry } from "@/src/context/EnquiryContext";
import { CssLink } from "@/src/components/ui/skiper-ui/skiper40";
import { cn } from "@/src/lib/utils";

interface NavbarProps {
  onOpenEnquiry: () => void;
  onNavigateConsultation?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry, onNavigateConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openDrawer, totalCount } = useEnquiry();

  useEffect(() => {
    let ticking = false;
    let prevScrolled = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrolled = window.scrollY > 40;
          if (currentScrolled !== prevScrolled) {
            setIsScrolled(currentScrolled);
            prevScrolled = currentScrolled;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#16261C] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#EFEAE0] focus:ring-2 focus:ring-[#A9803E]"
      >
        Skip to main content
      </a>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          isScrolled
            ? "bg-[#EFEAE0]/95 backdrop-blur-md border-b border-[#16261C]/10 py-3.5 shadow-sm text-[#16261C]"
            : "bg-gradient-to-b from-[#16261C]/80 via-[#16261C]/30 to-transparent py-5 text-[#EFEAE0]"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#"
            className={cn(
              "font-serif text-xl md:text-2xl font-semibold tracking-tight transition-colors flex items-center gap-2",
              isScrolled ? "text-[#16261C]" : "text-[#EFEAE0]"
            )}
          >
            The Green Room
          </a>

          {/* Zone 2: 4-6 clean text navigation links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 text-sm font-medium">
            <CssLink
              href="#story"
              className={isScrolled ? "text-[#16261C]" : "text-[#EFEAE0]"}
            >
              Philosophy
            </CssLink>
            <CssLink
              href="#room-experience"
              className={isScrolled ? "text-[#16261C]" : "text-[#EFEAE0]"}
            >
              The Sanctuary
            </CssLink>
            <CssLink
              href="#collection"
              className={isScrolled ? "text-[#16261C]" : "text-[#EFEAE0]"}
            >
              Collection
            </CssLink>
            <CssLink
              href="#hospitality"
              className={isScrolled ? "text-[#16261C]" : "text-[#EFEAE0]"}
            >
              Hotels & Estates
            </CssLink>
            <CssLink
              href="#journal"
              className={isScrolled ? "text-[#16261C]" : "text-[#EFEAE0]"}
            >
              Journal
            </CssLink>
            <CssLink
              href="/consultation"
              onClick={(e) => {
                if (onNavigateConsultation) {
                  e.preventDefault();
                  onNavigateConsultation();
                }
              }}
              className={isScrolled ? "text-[#16261C]" : "text-[#EFEAE0]"}
            >
              Free Visit
            </CssLink>
          </nav>

          {/* Zone 3: 1-2 primary actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenEnquiry}
              className={cn(
                "hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium tracking-wide rounded-md transition-all duration-200 border",
                isScrolled
                  ? "border-[#16261C] text-[#16261C] hover:bg-[#16261C] hover:text-[#EFEAE0]"
                  : "border-[#EFEAE0]/40 text-[#EFEAE0] hover:bg-[#EFEAE0] hover:text-[#16261C]"
              )}
            >
              <span>Enquire</span>
              <ArrowUpRight className="size-3.5" />
            </button>

            {/* Enquiry Shortlist Button with Tabular Badge */}
            <button
              onClick={openDrawer}
              aria-label={`Open enquiry shortlist, ${totalCount} specimens`}
              className={cn(
                "relative flex items-center justify-center size-10 rounded-full transition-colors",
                isScrolled
                  ? "bg-[#16261C]/5 hover:bg-[#16261C]/10 text-[#16261C]"
                  : "bg-white/10 hover:bg-white/20 text-[#EFEAE0]"
              )}
            >
              <BookmarkCheck className="size-4" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-[#A9803E] text-[10px] font-semibold text-white tabular-nums shadow-sm">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className={cn(
                "md:hidden flex items-center justify-center size-10 rounded-full",
                isScrolled ? "text-[#16261C]" : "text-[#EFEAE0]"
              )}
            >
              {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#16261C]/95 backdrop-blur-md pt-24 px-8 text-[#EFEAE0] md:hidden flex flex-col justify-between pb-12">
          <div className="flex flex-col gap-6 text-xl font-serif">
            <a
              href="#story"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#A9803E] transition-colors"
            >
              Philosophy
            </a>
            <a
              href="#room-experience"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#A9803E] transition-colors"
            >
              The Sanctuary Room
            </a>
            <a
              href="#collection"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#A9803E] transition-colors"
            >
              The Collection
            </a>
            <a
              href="#hospitality"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#A9803E] transition-colors"
            >
              Hotels & Estates
            </a>
            <a
              href="#guarantee"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#A9803E] transition-colors"
            >
              The Udaipur Guarantee
            </a>
            <a
              href="#journal"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#A9803E] transition-colors"
            >
              Journal
            </a>
            <a
              href="/consultation"
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (onNavigateConsultation) {
                  e.preventDefault();
                  onNavigateConsultation();
                }
              }}
              className="text-[#A9803E] hover:text-[#EFEAE0] transition-colors"
            >
              Free Styling Visit
            </a>
          </div>

          <div className="pt-8 border-t border-[#EFEAE0]/15 flex flex-col gap-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiry();
              }}
              className="w-full py-3.5 bg-[#A9803E] text-white rounded-lg font-medium text-sm flex items-center justify-center gap-2"
            >
              <span>Enquire for Your Property</span>
              <ArrowUpRight className="size-4" />
            </button>
            <div className="text-xs text-[#E4DDCE]/70 text-center">
              Saheli Nagar, Udaipur · +91 294 242 8890
            </div>
          </div>
        </div>
      )}
    </>
  );
};
