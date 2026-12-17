import React, { useState } from "react";
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, CheckCircle2, BookmarkCheck } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/src/components/ui/sheet";
import { useEnquiry } from "@/src/context/EnquiryContext";
import { isValidPhone, sanitizeTextInput } from "@/src/lib/security";
import confetti from "canvas-confetti";

export const EnquiryDrawer: React.FC = () => {
  const { items, isOpen, closeDrawer, updateQuantity, removeItem, clearItems } = useEnquiry();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enquiryConfirmed, setEnquiryConfirmed] = useState(false);
  const [deliveryScope, setDeliveryScope] = useState<"udaipur" | "national">("udaipur");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [formError, setFormError] = useState("");

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== "") return;
    const cleanName = sanitizeTextInput(customerName, 100);
    const cleanPhone = sanitizeTextInput(customerPhone, 24);
    const cleanAddress = sanitizeTextInput(customerAddress, 300);

    if (!cleanName || !isValidPhone(cleanPhone) || !cleanAddress) {
      setFormError("Please enter your name, a valid phone number, and your property address.");
      return;
    }

    setFormError("");
    setCustomerName(cleanName);
    setCustomerPhone(cleanPhone);
    setCustomerAddress(cleanAddress);

    confetti({
      particleCount: 70,
      spread: 65,
      origin: { y: 0.6 },
      colors: ["#A9803E", "#16261C", "#EFEAE0"],
    });

    setEnquiryConfirmed(true);
    setTimeout(() => {
      clearItems();
    }, 400);
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeDrawer()}>
      <SheetContent
        side="right"
        className="flex flex-col justify-between overflow-y-auto w-full sm:max-w-lg bg-[#EFEAE0] text-[#22201C] p-6"
      >
        <div>
          <SheetHeader className="border-b border-[#16261C]/10 pb-4 text-left">
            <SheetTitle className="font-serif text-2xl text-[#16261C] flex items-center justify-between">
              <span>Your Enquiry Shortlist</span>
              <span className="text-xs font-sans font-normal text-[#A9803E] bg-[#16261C] px-2.5 py-1 rounded-full">
                {items.reduce((s, i) => s + i.quantity, 0)} Specimens
              </span>
            </SheetTitle>
            <SheetDescription className="text-xs text-[#22201C]/70">
              Weighted stone or spun brass vessels included with every Green Room specimen.
            </SheetDescription>
          </SheetHeader>

          {enquiryConfirmed ? (
            <div className="py-12 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#16261C] text-[#A9803E]">
                <CheckCircle2 className="size-8" />
              </div>
              <h3 className="mt-4 font-serif text-2xl text-[#16261C]">
                Consultation Request Received
              </h3>
              <p className="mt-2 text-xs text-[#22201C]/80 leading-relaxed max-w-xs mx-auto">
                Thank you, {customerName}. Our Udaipur design concierge will reach out to coordinate dimensions, planter finishes, and placement details.
              </p>
              <div className="mt-6 rounded-xl bg-[#E4DDCE] p-4 text-left text-xs space-y-1">
                <div className="font-mono text-[11px] text-[#A9803E]">
                  REFERENCE #TGR-{Math.floor(1000 + Math.random() * 9000)}
                </div>
                <div className="font-medium text-[#16261C]">Location: {customerAddress}</div>
                <div className="text-[#22201C]/70">Udaipur Concierge: +91 294 242 8890</div>
              </div>
              <button
                onClick={() => {
                  setEnquiryConfirmed(false);
                  setIsSubmitting(false);
                  closeDrawer();
                }}
                className="mt-6 w-full rounded-lg bg-[#16261C] py-3 text-xs font-medium text-[#EFEAE0] hover:bg-[#A9803E]"
              >
                Continue exploring collection
              </button>
            </div>
          ) : isSubmitting ? (
            <form onSubmit={handleSubmitEnquiry} className="py-6 space-y-4 text-left">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="shortlist-website">Website</label>
                <input
                  id="shortlist-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#A9803E] font-medium block">
                  Property Details
                </span>
                <h4 className="font-serif text-lg text-[#16261C]">
                  Where will these specimens be styled?
                </h4>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#22201C]/70 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Radhika Mehta"
                  className="w-full rounded-lg bg-[#E4DDCE]/60 px-3.5 py-2 text-sm text-[#16261C] border border-[#16261C]/20 focus:outline-none focus:border-[#A9803E]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#22201C]/70 mb-1">
                  Contact Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={24}
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98290 XXXXX"
                  className="w-full rounded-lg bg-[#E4DDCE]/60 px-3.5 py-2 text-sm text-[#16261C] border border-[#16261C]/20 focus:outline-none focus:border-[#A9803E] font-mono"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#22201C]/70 mb-1">
                  Property Address &amp; City *
                </label>
                <textarea
                  rows={2}
                  required
                  maxLength={300}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Residence, Villa, or Hotel Name, Street, City"
                  className="w-full rounded-lg bg-[#E4DDCE]/60 px-3.5 py-2 text-sm text-[#16261C] border border-[#16261C]/20 focus:outline-none focus:border-[#A9803E]"
                />
              </div>

              {formError && (
                <p className="text-xs text-red-700 font-medium" role="alert">
                  {formError}
                </p>
              )}

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDeliveryScope("udaipur")}
                  className={`p-3 rounded-xl border text-left text-xs transition-all ${
                    deliveryScope === "udaipur"
                      ? "border-[#A9803E] bg-[#16261C] text-[#EFEAE0]"
                      : "border-[#16261C]/15 bg-[#E4DDCE]/50 text-[#22201C]"
                  }`}
                >
                  <strong className="block">Udaipur Studio</strong>
                  <span className="text-[11px] opacity-80">On-site styling &amp; placement</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryScope("national")}
                  className={`p-3 rounded-xl border text-left text-xs transition-all ${
                    deliveryScope === "national"
                      ? "border-[#A9803E] bg-[#16261C] text-[#EFEAE0]"
                      : "border-[#16261C]/15 bg-[#E4DDCE]/50 text-[#22201C]"
                  }`}
                >
                  <strong className="block">Pan-India</strong>
                  <span className="text-[11px] opacity-80">Custom crated dispatch</span>
                </button>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsSubmitting(false)}
                  className="rounded-lg border border-[#16261C]/20 px-4 py-2.5 text-xs text-[#16261C] hover:bg-[#E4DDCE]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#A9803E] py-2.5 text-xs font-semibold text-white hover:bg-[#8F6A2E] transition-colors flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span>Request Concierge Consultation</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="py-20 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#E4DDCE] text-[#16261C]/50">
                <BookmarkCheck className="size-6" />
              </div>
              <h4 className="mt-4 font-serif text-lg text-[#16261C]">Your shortlist is empty</h4>
              <p className="mt-1 text-xs text-[#22201C]/60 max-w-xs mx-auto">
                Select botanical specimens from The Green Room collection to build an enquiry list for your space.
              </p>
              <button
                onClick={closeDrawer}
                className="mt-6 rounded-lg bg-[#16261C] px-5 py-2.5 text-xs font-medium text-[#EFEAE0] hover:bg-[#A9803E]"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <div className="mt-6 divide-y divide-[#16261C]/10 max-h-[52vh] overflow-y-auto pr-1">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="py-4 flex gap-4 items-center">
                  <div className="size-20 rounded-xl overflow-hidden arch-window bg-[#16261C] shrink-0 border border-[#16261C]/15">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h5 className="font-serif text-sm font-semibold text-[#16261C] truncate">
                      {product.name}
                    </h5>
                    <div className="text-[11px] text-[#22201C]/65 truncate">
                      {product.planter}
                    </div>
                    <div className="text-[11px] text-[#A9803E] font-medium mt-0.5">
                      {product.height} · {product.sunRating}
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-[#16261C]/20 rounded-lg bg-[#E4DDCE]/50">
                        <button
                          type="button"
                          aria-label={`Decrease quantity for ${product.name}`}
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="px-2 py-0.5 text-xs text-[#16261C] hover:bg-[#16261C]/10"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="px-2 text-xs font-mono font-medium text-[#16261C]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity for ${product.name}`}
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="px-2 py-0.5 text-xs text-[#16261C] hover:bg-[#16261C]/10"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${product.name} from shortlist`}
                        onClick={() => removeItem(product.id)}
                        className="text-[#22201C]/40 hover:text-red-600 p-1"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {!enquiryConfirmed && items.length > 0 && !isSubmitting && (
          <div className="pt-6 border-t border-[#16261C]/10 space-y-4">
            <div className="rounded-xl bg-[#E4DDCE]/60 p-3.5 text-xs text-[#22201C]/80 border border-[#16261C]/10">
              Our Udaipur team prepares bespoke placement guidance, custom planter finishes, and specification sheets for your selected specimens.
            </div>

            <button
              onClick={() => setIsSubmitting(true)}
              className="w-full rounded-lg bg-[#16261C] py-3 text-xs font-semibold text-[#EFEAE0] hover:bg-[#A9803E] transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
            >
              <span>Request Consultation for Selection</span>
              <ArrowRight className="size-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#22201C]/60">
              <ShieldCheck className="size-3.5 text-[#A9803E]" />
              <span>10-Year Udaipur Architectural Guarantee</span>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
