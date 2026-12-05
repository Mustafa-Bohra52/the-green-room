import React, { useState } from "react";
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, CheckCircle2, Sparkles, ShoppingBag } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/src/components/ui/sheet";
import { useCart } from "@/src/context/CartContext";
import { formatINR } from "@/src/lib/utils";
import confetti from "canvas-confetti";

export const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, updateQuantity, removeItem, clearCart, subtotal } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [deliveryType, setDeliveryType] = useState<"udaipur" | "national">("udaipur");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerAddress) return;

    // Trigger celebration
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#A9803E", "#16261C", "#EFEAE0"],
    });

    setOrderConfirmed(true);
    setTimeout(() => {
      clearCart();
    }, 400);
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent side="right" className="flex flex-col justify-between overflow-y-auto w-full sm:max-w-lg bg-[#EFEAE0] text-[#22201C] p-6">
        <div>
          <SheetHeader className="border-b border-[#16261C]/10 pb-4 text-left">
            <SheetTitle className="font-serif text-2xl text-[#16261C] flex items-center justify-between">
              <span>Your Curated Bag</span>
              <span className="text-xs font-sans font-normal text-[#A9803E] bg-[#16261C] px-2.5 py-1 rounded-full">
                {items.reduce((s, i) => s + i.quantity, 0)} Specimens
              </span>
            </SheetTitle>
            <SheetDescription className="text-xs text-[#22201C]/70">
              Hand-weighted stone planters included with every botanical specimen.
            </SheetDescription>
          </SheetHeader>

          {/* Cart Contents */}
          {orderConfirmed ? (
            <div className="py-12 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#16261C] text-[#A9803E]">
                <CheckCircle2 className="size-8" />
              </div>
              <h3 className="mt-4 font-serif text-2xl text-[#16261C]">
                Order Confirmed
              </h3>
              <p className="mt-2 text-xs text-[#22201C]/80 leading-relaxed max-w-xs mx-auto">
                Thank you, {customerName}. Your botanical pieces are being inspected and prepared for white-glove placement in Udaipur.
              </p>
              <div className="mt-6 rounded-xl bg-[#E4DDCE] p-4 text-left text-xs space-y-1">
                <div className="font-mono text-[11px] text-[#A9803E]">ORDER #TGR-{Math.floor(1000 + Math.random() * 9000)}</div>
                <div className="font-medium text-[#16261C]">Destination: {customerAddress}</div>
                <div className="text-[#22201C]/70">Delivery Concierge: +91 294 242 8890</div>
              </div>
              <button
                onClick={() => {
                  setOrderConfirmed(false);
                  setIsCheckingOut(false);
                  closeCart();
                }}
                className="mt-6 w-full rounded-lg bg-[#16261C] py-3 text-xs font-medium text-[#EFEAE0] hover:bg-[#A9803E]"
              >
                Continue exploring collection
              </button>
            </div>
          ) : isCheckingOut ? (
            <form onSubmit={handlePlaceOrder} className="py-6 space-y-4 text-left">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#A9803E] font-medium block">
                  Delivery Details
                </span>
                <h4 className="font-serif text-lg text-[#16261C]">
                  Where should we install your specimens?
                </h4>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#22201C]/70 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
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
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98290 XXXXX"
                  className="w-full rounded-lg bg-[#E4DDCE]/60 px-3.5 py-2 text-sm text-[#16261C] border border-[#16261C]/20 focus:outline-none focus:border-[#A9803E] font-mono"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#22201C]/70 mb-1">
                  Delivery Address & City *
                </label>
                <textarea
                  rows={2}
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Apartment/Villa, Street, City, Postal Code"
                  className="w-full rounded-lg bg-[#E4DDCE]/60 px-3.5 py-2 text-sm text-[#16261C] border border-[#16261C]/20 focus:outline-none focus:border-[#A9803E]"
                />
              </div>

              {/* Delivery Speed Selector */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDeliveryType("udaipur")}
                  className={`p-3 rounded-xl border text-left text-xs transition-all ${
                    deliveryType === "udaipur"
                      ? "border-[#A9803E] bg-[#16261C] text-[#EFEAE0]"
                      : "border-[#16261C]/15 bg-[#E4DDCE]/50 text-[#22201C]"
                  }`}
                >
                  <strong className="block">Udaipur Metro</strong>
                  <span className="text-[11px] opacity-80">White-glove room placement (Free)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryType("national")}
                  className={`p-3 rounded-xl border text-left text-xs transition-all ${
                    deliveryType === "national"
                      ? "border-[#A9803E] bg-[#16261C] text-[#EFEAE0]"
                      : "border-[#16261C]/15 bg-[#E4DDCE]/50 text-[#22201C]"
                  }`}
                >
                  <strong className="block">All India</strong>
                  <span className="text-[11px] opacity-80">Reinforced timber crate (Free)</span>
                </button>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsCheckingOut(false)}
                  className="rounded-lg border border-[#16261C]/20 px-4 py-2.5 text-xs text-[#16261C] hover:bg-[#E4DDCE]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#A9803E] py-2.5 text-xs font-semibold text-white hover:bg-[#8F6A2E] transition-colors flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span>Confirm Order · {formatINR(subtotal)}</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </form>
          ) : items.length === 0 ? (
            <div className="py-20 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#E4DDCE] text-[#16261C]/50">
                <ShoppingBag className="size-6" />
              </div>
              <h4 className="mt-4 font-serif text-lg text-[#16261C]">Your bag is empty</h4>
              <p className="mt-1 text-xs text-[#22201C]/60 max-w-xs mx-auto">
                Select an architectural tree or cascading vine from our collection to furnish your space.
              </p>
              <button
                onClick={closeCart}
                className="mt-6 rounded-lg bg-[#16261C] px-5 py-2.5 text-xs font-medium text-[#EFEAE0] hover:bg-[#A9803E]"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <div className="mt-6 divide-y divide-[#16261C]/10 max-h-[50vh] overflow-y-auto pr-1">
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
                    <div className="text-[11px] text-[#22201C]/60 truncate">
                      {product.planter}
                    </div>
                    <div className="text-xs font-medium text-[#16261C] mt-1 tabular-nums">
                      {formatINR(product.price * quantity)}
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-[#16261C]/20 rounded-lg bg-[#E4DDCE]/50">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="px-2 py-0.5 text-xs text-[#16261C] hover:bg-[#16261C]/10"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="px-2 text-xs font-mono font-medium text-[#16261C]">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="px-2 py-0.5 text-xs text-[#16261C] hover:bg-[#16261C]/10"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>

                      <button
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

        {/* Footer Checkout Summary */}
        {!orderConfirmed && items.length > 0 && !isCheckingOut && (
          <div className="pt-6 border-t border-[#16261C]/10 space-y-4">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-[#22201C]/70">
                <span>Subtotal</span>
                <span className="font-mono text-[#16261C]">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#22201C]/70">
                <span>White-Glove Placement in Udaipur</span>
                <span className="text-[#A9803E] font-medium">Complimentary</span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#16261C] pt-2 border-t border-[#16261C]/10">
                <span>Estimated Total</span>
                <span className="font-mono text-base tabular-nums">{formatINR(subtotal)}</span>
              </div>
            </div>

            <button
              onClick={() => setIsCheckingOut(true)}
              className="w-full rounded-lg bg-[#16261C] py-3 text-xs font-semibold text-[#EFEAE0] hover:bg-[#A9803E] transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="size-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-[#22201C]/60">
              <ShieldCheck className="size-3.5 text-[#A9803E]" />
              <span>10-Year Udaipur Sun Guarantee Included</span>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
