import React, { useEffect, useState } from "react";
import { Eye, BookmarkCheck, Check, Sparkles } from "lucide-react";
import { PRODUCTS, Product } from "@/src/data/mockData";
import { useEnquiry } from "@/src/context/EnquiryContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/src/components/ui/dialog";
import { Skiper76PlantCloseUp } from "@/src/components/ui/skiper-ui/skiper76";

interface ProductGridProps {
  initialFilter?: string | null;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ initialFilter }) => {
  const { addItem } = useEnquiry();
  const [selectedCategory, setSelectedCategory] = useState<string>(initialFilter || "All");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialFilter) {
      setSelectedCategory(initialFilter);
    }
  }, [initialFilter]);

  const categories = [
    "All",
    "Statement Trees",
    "Sculptural Plants",
    "Indoor Greenery",
    "Ornamental Grasses",
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (product: Product, e?: React.MouseEvent) => {
    e?.stopPropagation();
    addItem(product, 1);
    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1800);
  };

  return (
    <section id="collection" className="relative w-full bg-[#EFEAE0] py-24 px-6 lg:px-12 text-[#22201C]">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
              <Sparkles className="size-3.5" />
              The Specimen Collection
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#16261C]">
              Architectural botanicals by The Green Room
            </h2>
            <p className="mt-2 text-sm text-[#22201C]/80 leading-relaxed font-light">
              Molded from living flora, anchored in weighted limestone or spun brass vessels, and prepared to order at our Udaipur atelier.
            </p>
          </div>

          {/* Interactive Category Filter Tabs (Zero-Pill Discipline: Clean Segmented Control) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#E4DDCE]/60 border border-[#16261C]/10 self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  selectedCategory === cat
                    ? "bg-[#16261C] text-[#EFEAE0] shadow-sm"
                    : "text-[#22201C]/70 hover:text-[#16261C] hover:bg-[#EFEAE0]/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const isAdded = justAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group relative flex flex-col justify-between rounded-2xl bg-[#EFEAE0] p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border border-[#16261C]/10 hover:border-[#A9803E]/50"
              >
                {/* Jharokha Arched Frame with Image Swap on Hover */}
                <div
                  onClick={() => setQuickViewProduct(product)}
                  className="relative h-96 w-full arch-window bg-[#16261C] overflow-hidden cursor-pointer"
                >
                  {/* Primary Image */}
                  <img
                    src={product.image}
                    alt={`${product.name} (${product.height}) in ${product.planter}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-opacity duration-700 ease-out group-hover:opacity-0"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  {/* Secondary / Hover Image Reveal */}
                  <img
                    src={product.hoverImage}
                    alt={`${product.name} styled in an Udaipur interior`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  {/* Subtle Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16261C]/60 via-transparent to-transparent pointer-events-none" />

                  {/* Quick-View Overlay Action */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-[#16261C]/30 backdrop-blur-[1px]">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#EFEAE0] px-4 py-2 text-xs font-medium text-[#16261C] shadow-lg border border-[#16261C]/20">
                      <Eye className="size-3.5" />
                      <span>Inspect & botanical specs</span>
                    </span>
                  </div>

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="rounded-md bg-[#16261C]/80 px-2 py-0.5 text-[10px] font-medium text-[#E4DDCE] backdrop-blur-sm border border-[#A9803E]/30">
                      {product.height}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="rounded-md bg-[#16261C]/80 px-2 py-0.5 text-[10px] font-medium text-[#A9803E] backdrop-blur-sm border border-[#A9803E]/30 font-mono">
                      {product.sunRating}
                    </span>
                  </div>
                </div>

                {/* Card Content & Pricing */}
                <div className="pt-4 pb-2 px-1 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-baseline justify-between text-xs text-[#22201C]/60 mb-1">
                      <span>{product.category}</span>
                      <span className="text-[#A9803E] font-medium">Udaipur Tested</span>
                    </div>

                    <h3
                      onClick={() => setQuickViewProduct(product)}
                      className="font-serif text-xl font-semibold text-[#16261C] group-hover:text-[#A9803E] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#22201C]/75 line-clamp-1">
                      {product.tagline}
                    </p>

                    <div className="mt-2 text-[11px] text-[#22201C]/60">
                      Vessel: {product.planter}
                    </div>
                  </div>

                  {/* Vessel & Enquiry Action */}
                  <div className="mt-5 pt-3 border-t border-[#16261C]/10 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-xs font-medium text-[#16261C] block truncate">
                        {product.height} · {product.room}
                      </span>
                      <span className="text-[11px] text-[#22201C]/60 block">
                        Includes signature planter
                      </span>
                    </div>

                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      aria-label={`Add ${product.name} to enquiry shortlist`}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium transition-all shrink-0 cursor-pointer ${
                        isAdded
                          ? "bg-[#A9803E] text-white"
                          : "bg-[#16261C] text-[#EFEAE0] hover:bg-[#1F3327] hover:text-[#A9803E]"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="size-3.5 text-white" />
                          <span>Shortlisted</span>
                        </>
                      ) : (
                        <>
                          <BookmarkCheck className="size-3.5" />
                          <span>Enquire</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Quick View Dialog with Skiper 76 Botanical Texture Inspector */}
      {quickViewProduct && (
        <Dialog
          open={!!quickViewProduct}
          onOpenChange={(open) => !open && setQuickViewProduct(null)}
        >
          <DialogContent className="max-w-4xl p-6 bg-[#EFEAE0] border border-[#16261C]/20 shadow-2xl">
            <DialogHeader className="mb-4">
              <DialogTitle className="font-serif text-2xl text-[#16261C]">
                {quickViewProduct.name}
              </DialogTitle>
              <DialogDescription className="text-xs text-[#22201C]/70">
                {quickViewProduct.tagline} · {quickViewProduct.height}
              </DialogDescription>
            </DialogHeader>

            {/* Skiper 76 Botanical Texture Loupe Component */}
            <Skiper76PlantCloseUp
              image={quickViewProduct.image}
              zoomImage={quickViewProduct.zoomImage}
              title={quickViewProduct.name}
              botanicalSpecs={quickViewProduct.specs}
            />

            {/* Dialog Footer Actions */}
            <div className="mt-6 pt-4 border-t border-[#16261C]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-serif text-lg font-medium text-[#16261C] block">
                  Includes {quickViewProduct.planter}
                </span>
                <span className="text-xs text-[#22201C]/60 block">
                  Custom heights &amp; vessel finishes available via Udaipur consultation
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    handleAddToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="rounded-lg bg-[#16261C] px-6 py-3 text-sm font-medium text-[#EFEAE0] hover:bg-[#A9803E] hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <BookmarkCheck className="size-4" />
                  <span>Add to enquiry shortlist</span>
                </button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
};
