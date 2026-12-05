import React, { useState } from "react";
import { Instagram, ArrowRight, BookOpen, Clock, Calendar, Sparkles } from "lucide-react";
import { JOURNAL_POSTS, JournalPost } from "@/src/data/mockData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/src/components/ui/dialog";

const INSTAGRAM_TILES = [
  {
    id: "ig-1",
    image: "/plants/post_1_1_1.png",
    caption: "Morning light catching the 2.1m Aravali Fig in a Saheli Nagar salon. #TheGreenRoom",
  },
  {
    id: "ig-2",
    image: "/plants/post_3_1_1.png",
    caption: "Pichola Olive Tree in spun antique brass overlooking Lake Pichola at sunset.",
  },
  {
    id: "ig-3",
    image: "/plants/post_4_1_3.png",
    caption: "Cascading pothos and monstera foliage draped along sandstone archway moldings.",
  },
  {
    id: "ig-4",
    image: "/plants/post_4_1_1.png",
    caption: "Mewar Birds of Paradise in fluted Italian travertine. Zero watering ever.",
  },
  {
    id: "ig-5",
    image: "/plants/post_3_1_2.png",
    caption: "Hospitality courtyard fit-out in Udaipur. Outdoor sun-shielded fronds.",
  },
];

export const InstagramAndJournal: React.FC = () => {
  const [readingPost, setReadingPost] = useState<JournalPost | null>(null);

  return (
    <>
      {/* Instagram Strip */}
      <section className="relative w-full bg-[#EFEAE0] pt-20 pb-16 px-6 lg:px-12 text-[#22201C] border-b border-[#16261C]/10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
                <Instagram className="size-3.5" />
                Social Curation
              </span>
              <h3 className="mt-1 font-serif text-2xl text-[#16261C]">
                Follow @thegreenroom.space
              </h3>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#16261C] hover:text-[#A9803E] transition-colors self-start sm:self-auto"
            >
              <span>View daily styling journal</span>
              <ArrowRight className="size-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {INSTAGRAM_TILES.map((tile) => (
              <a
                key={tile.id}
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square overflow-hidden arch-window bg-[#16261C] border border-[#16261C]/15 transition-all hover:border-[#A9803E] hover:shadow-lg"
              >
                <img
                  src={tile.image}
                  alt={tile.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-[#16261C]/75 p-4 flex flex-col justify-end text-left opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-[11px] text-[#EFEAE0] line-clamp-3 leading-snug">
                    {tile.caption}
                  </p>
                  <span className="mt-2 text-[10px] text-[#A9803E] font-medium flex items-center gap-1">
                    <Instagram className="size-3" />
                    <span>@thegreenroom.space</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Journal Preview */}
      <section id="journal" className="relative w-full bg-[#EFEAE0] py-24 px-6 lg:px-12 text-[#22201C]">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-xl mb-12">
            <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
              <BookOpen className="size-3.5" />
              The Journal
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#16261C]">
              Notes on architectural greenery & Udaipur light
            </h2>
            <p className="mt-2 text-sm text-[#22201C]/80 leading-relaxed font-light">
              Essays by our interior stylists on living with artificial botanicals, climate testing, and heritage space proportioning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_POSTS.map((post) => (
              <article
                key={post.id}
                onClick={() => setReadingPost(post)}
                className="group flex flex-col justify-between rounded-2xl bg-[#E4DDCE]/40 p-3 border border-[#16261C]/10 transition-all duration-300 hover:border-[#A9803E]/50 hover:shadow-lg cursor-pointer"
              >
                <div>
                  <div className="relative h-60 w-full arch-window overflow-hidden bg-[#16261C]">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>

                  <div className="mt-4 px-2">
                    <div className="flex items-center gap-3 text-[11px] text-[#22201C]/60 mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3" />
                        {post.date}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="size-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-medium text-[#16261C] group-hover:text-[#A9803E] transition-colors leading-snug">
                      {post.title}
                    </h3>

                    <p className="mt-2 text-xs text-[#22201C]/75 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-3 px-2 border-t border-[#16261C]/10 flex items-center justify-between text-xs font-medium text-[#16261C] group-hover:text-[#A9803E]">
                  <span>Read article</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Journal Post Reader Modal */}
      {readingPost && (
        <Dialog open={!!readingPost} onOpenChange={(open) => !open && setReadingPost(null)}>
          <DialogContent className="max-w-2xl p-6 sm:p-8 bg-[#EFEAE0] text-[#22201C] border border-[#16261C]/20 shadow-2xl">
            <DialogHeader>
              <div className="flex items-center gap-3 text-xs text-[#A9803E] mb-2">
                <span>{readingPost.date}</span>
                <span>·</span>
                <span>{readingPost.readTime}</span>
              </div>
              <DialogTitle className="font-serif text-2xl sm:text-3xl text-[#16261C] leading-snug">
                {readingPost.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-[#22201C]/70">
                Editorial dispatch from The Green Room Atelier, Udaipur.
              </DialogDescription>
            </DialogHeader>

            <div className="relative h-64 w-full arch-window overflow-hidden my-4">
              <img
                src={readingPost.image}
                alt={readingPost.title}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-4 text-sm text-[#22201C]/85 leading-relaxed font-light">
              <p>{readingPost.excerpt}</p>
              <p>
                In an arid climate like Rajasthan, the tension between historic sandstone architecture and tropical greenery has always existed. When live tropicals are imported into Udaipur, the high-chlorine municipal water and afternoon UV index quickly cause leaf necrosis and chalky mineral buildup on decorative planters.
              </p>
              <p>
                By engineering UV-50+ polymer fronds and anchoring them into hand-sculpted local Mewar sandstone, designers achieve the serene softness of living flora without subjecting living plants to conditions they were never evolved to withstand.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#16261C]/15 flex justify-end">
              <button
                onClick={() => setReadingPost(null)}
                className="rounded-lg bg-[#16261C] px-5 py-2.5 text-xs font-medium text-[#EFEAE0] hover:bg-[#A9803E]"
              >
                Close article
              </button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};
