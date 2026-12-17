import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Instagram,
  ArrowUpRight,
  Film,
  Image as ImageIcon,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  INSTAGRAM_FEED_POSTS,
  INSTAGRAM_PROFILE,
  InstagramFeedPost,
} from "@/src/data/mockData";
import {
  loadInstagramEmbedScript,
  parseInstagramUrl,
  processInstagramEmbeds,
} from "@/src/lib/instagram";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/src/components/ui/dialog";

type MediaFilter = "all" | "post" | "reel";

interface InstagramCardProps {
  post: InstagramFeedPost;
  onSelectPreview: (post: InstagramFeedPost) => void;
}

const FallbackPostCard: React.FC<{
  post: InstagramFeedPost;
  targetUrl: string;
  isConfiguredEmbed: boolean;
  onSelectPreview: (post: InstagramFeedPost) => void;
}> = ({ post, targetUrl, isConfiguredEmbed, onSelectPreview }) => {
  const isReel = post.mediaType === "reel";

  return (
    <article
      onClick={() => onSelectPreview(post)}
      className="group flex flex-col justify-between rounded-2xl bg-[#E4DDCE]/45 p-3.5 border border-[#16261C]/12 transition-all duration-300 hover:border-[#A9803E]/60 hover:shadow-lg cursor-pointer"
    >
      <div>
        {/* Card Header mimicking an Instagram post header */}
        <div className="flex items-center justify-between px-1.5 pb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#16261C] text-[#A9803E] border border-[#A9803E]/30">
              <Instagram className="size-3.5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#16261C] truncate">
                {INSTAGRAM_PROFILE.handle}
              </p>
              <p className="text-[11px] text-[#22201C]/60 flex items-center gap-1 truncate">
                <MapPin className="size-2.5 shrink-0 text-[#A9803E]" />
                <span className="truncate">{post.location}</span>
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#16261C]/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#16261C]/80 shrink-0">
            {isReel ? <Film className="size-3 text-[#A9803E]" /> : <ImageIcon className="size-3 text-[#A9803E]" />}
            {isReel ? "Reel" : "Post"}
          </span>
        </div>

        {/* Arched Studio Photo Frame */}
        <div className="relative aspect-[4/5] w-full arch-window bg-[#16261C] border border-[#16261C]/10 overflow-hidden">
          <img
            src={post.fallbackImage}
            alt={`${post.featuredProduct ?? "The Green Room botanical installation"} — ${post.location}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16261C]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
            <span className="text-[11px] font-medium text-[#EFEAE0] inline-flex items-center gap-1.5">
              <span>{isConfiguredEmbed ? "Open Instagram post" : "Inspect installation note"}</span>
              <ArrowUpRight className="size-3.5 text-[#A9803E]" />
            </span>
          </div>
        </div>

        {/* Caption */}
        <div className="mt-3.5 px-1.5">
          <p className="text-xs text-[#22201C]/85 leading-relaxed line-clamp-3">
            <span className="font-semibold text-[#16261C] mr-1.5">
              {INSTAGRAM_PROFILE.handle}
            </span>
            {post.caption}
          </p>
        </div>
      </div>

      {/* Footer Metadata */}
      <div className="mt-4 pt-3 px-1.5 border-t border-[#16261C]/10 flex items-center justify-between gap-2 text-[11px]">
        {post.featuredProduct ? (
          <span className="text-[#22201C]/65 truncate">
            Specimen: <strong className="font-medium text-[#16261C]">{post.featuredProduct}</strong>
          </span>
        ) : (
          <span className="text-[#22201C]/60">Udaipur Atelier</span>
        )}
        <a
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1 font-medium text-[#A9803E] hover:text-[#16261C] transition-colors shrink-0"
        >
          <span>Instagram</span>
          <ArrowUpRight className="size-3" />
        </a>
      </div>
    </article>
  );
};

const LiveInstagramEmbedCard: React.FC<{
  post: InstagramFeedPost;
  permalink: string;
  onSelectPreview: (post: InstagramFeedPost) => void;
}> = ({ post, permalink, onSelectPreview }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");

  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;
    if (!container) return;

    setStatus("loading");
    container.replaceChildren();

    const blockquote = document.createElement("blockquote");
    blockquote.className = "instagram-media";
    blockquote.setAttribute("data-instgrm-permalink", permalink);
    blockquote.setAttribute("data-instgrm-captioned", "");
    blockquote.setAttribute("data-instgrm-version", "14");
    blockquote.style.background = "#FAF7F2";
    blockquote.style.border = "0";
    blockquote.style.borderRadius = "14px";
    blockquote.style.margin = "0";
    blockquote.style.maxWidth = "100%";
    blockquote.style.minWidth = "280px";
    blockquote.style.padding = "0";
    blockquote.style.width = "100%";

    container.appendChild(blockquote);

    const observer = new MutationObserver(() => {
      if (cancelled) return;
      if (container.querySelector("iframe.instagram-media, iframe")) {
        setStatus("ready");
        observer.disconnect();
      }
    });
    observer.observe(container, { childList: true, subtree: true });

    const timeoutId = window.setTimeout(() => {
      if (!cancelled && !container.querySelector("iframe")) {
        setStatus("fallback");
        observer.disconnect();
      }
    }, 8000);

    loadInstagramEmbedScript()
      .then(() => {
        if (!cancelled) {
          processInstagramEmbeds(container);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStatus("fallback");
          observer.disconnect();
        }
      });

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      observer.disconnect();
      container.replaceChildren();
    };
  }, [permalink]);

  if (status === "fallback") {
    return (
      <FallbackPostCard
        post={post}
        targetUrl={permalink}
        isConfiguredEmbed
        onSelectPreview={onSelectPreview}
      />
    );
  }

  return (
    <div className="relative rounded-2xl bg-[#E4DDCE]/40 p-2.5 border border-[#16261C]/12 overflow-hidden">
      {status === "loading" && (
        <div className="rounded-xl bg-[#FAF7F2] p-4 border border-[#16261C]/10 animate-pulse space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-full bg-[#16261C]/15" />
            <div className="space-y-1.5 flex-1">
              <div className="h-2.5 w-28 rounded bg-[#16261C]/15" />
              <div className="h-2 w-20 rounded bg-[#16261C]/10" />
            </div>
          </div>
          <div className="aspect-[4/5] w-full rounded-xl bg-[#16261C]/10" />
          <div className="h-2.5 w-3/4 rounded bg-[#16261C]/10" />
        </div>
      )}
      <div
        ref={containerRef}
        className={status === "loading" ? "sr-only" : "w-full overflow-hidden rounded-xl"}
      />
    </div>
  );
};

const InstagramFeedCard: React.FC<InstagramCardProps> = ({ post, onSelectPreview }) => {
  const parsed = useMemo(() => parseInstagramUrl(post.embedUrl), [post.embedUrl]);

  if (parsed) {
    return (
      <LiveInstagramEmbedCard
        post={post}
        permalink={parsed.permalink}
        onSelectPreview={onSelectPreview}
      />
    );
  }

  return (
    <FallbackPostCard
      post={post}
      targetUrl={INSTAGRAM_PROFILE.url}
      isConfiguredEmbed={false}
      onSelectPreview={onSelectPreview}
    />
  );
};

export const InstagramFeed: React.FC = () => {
  const [filter, setFilter] = useState<MediaFilter>("all");
  const [previewPost, setPreviewPost] = useState<InstagramFeedPost | null>(null);

  const visiblePosts = useMemo(() => {
    if (filter === "all") return INSTAGRAM_FEED_POSTS;
    return INSTAGRAM_FEED_POSTS.filter((item) => {
      const parsed = parseInstagramUrl(item.embedUrl);
      const effectiveType = parsed?.mediaType ?? item.mediaType;
      return effectiveType === filter;
    });
  }, [filter]);

  const previewTargetUrl = previewPost
    ? parseInstagramUrl(previewPost.embedUrl)?.permalink ?? INSTAGRAM_PROFILE.url
    : INSTAGRAM_PROFILE.url;

  return (
    <section
      id="instagram-feed"
      className="relative w-full bg-[#EFEAE0] py-24 px-6 lg:px-12 text-[#22201C] border-t border-[#16261C]/10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-widest text-[#A9803E] font-medium flex items-center gap-1.5">
              <Instagram className="size-3.5" />
              Instagram Feed · {INSTAGRAM_PROFILE.handle}
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#16261C]">
              Seen in Udaipur homes & hospitality suites
            </h2>
            <p className="mt-2 text-sm text-[#22201C]/80 leading-relaxed font-light">
              Installations, styling reels, and sunlit rooms featuring our collection—shared straight from our atelier and client properties.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Pills */}
            <div
              className="inline-flex items-center rounded-full border border-[#16261C]/15 bg-[#E4DDCE]/50 p-1 text-xs"
              role="group"
              aria-label="Filter Instagram feed"
            >
              {(
                [
                  { id: "all", label: "All" },
                  { id: "post", label: "Posts" },
                  { id: "reel", label: "Reels" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 font-medium transition-colors cursor-pointer ${
                    filter === tab.id
                      ? "bg-[#16261C] text-[#EFEAE0]"
                      : "text-[#16261C]/75 hover:text-[#16261C]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <a
              href={INSTAGRAM_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#16261C] px-5 py-2.5 text-xs font-medium text-[#EFEAE0] hover:bg-[#A9803E] transition-colors shadow-sm"
            >
              <Instagram className="size-3.5" />
              <span>Follow {INSTAGRAM_PROFILE.handle}</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>

        {/* 3-Column Feed Grid (sized >= 326px/card on desktop for official Instagram embeds) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {visiblePosts.map((post) => (
            <InstagramFeedCard
              key={post.id}
              post={post}
              onSelectPreview={setPreviewPost}
            />
          ))}
        </div>
      </div>

      {/* Curated Post Detail Lightbox */}
      {previewPost && (
        <Dialog
          open={!!previewPost}
          onOpenChange={(open) => !open && setPreviewPost(null)}
        >
          <DialogContent className="max-w-xl p-6 sm:p-8 bg-[#EFEAE0] text-[#22201C] border border-[#16261C]/20 shadow-2xl">
            <DialogHeader>
              <div className="flex items-center gap-2 text-xs text-[#A9803E] uppercase tracking-wider mb-1">
                <Instagram className="size-3.5" />
                <span>{INSTAGRAM_PROFILE.handle}</span>
                <span>·</span>
                <span>{previewPost.location}</span>
              </div>
              <DialogTitle className="font-serif text-2xl text-[#16261C]">
                {previewPost.featuredProduct ?? "Atelier Styling Dispatch"}
              </DialogTitle>
              <DialogDescription className="text-xs text-[#22201C]/70">
                Installed in Udaipur · UV-tested architectural greenery
              </DialogDescription>
            </DialogHeader>

            <div className="relative aspect-[4/5] max-h-[400px] w-full arch-window overflow-hidden my-3 bg-[#16261C]">
              <img
                src={previewPost.fallbackImage}
                alt={previewPost.caption}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="text-sm text-[#22201C]/85 leading-relaxed font-light">
              {previewPost.caption}
            </p>

            {previewPost.featuredProduct && (
              <div className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#16261C]/80 bg-[#E4DDCE]/70 px-3 py-1.5 rounded-lg border border-[#16261C]/10 w-fit">
                <Sparkles className="size-3.5 text-[#A9803E]" />
                <span>Featured specimen: {previewPost.featuredProduct}</span>
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-[#16261C]/15 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setPreviewPost(null)}
                className="rounded-lg border border-[#16261C]/20 px-4 py-2 text-xs font-medium text-[#16261C] hover:bg-[#16261C]/5 transition-colors cursor-pointer"
              >
                Close
              </button>
              <a
                href={previewTargetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16261C] px-5 py-2 text-xs font-medium text-[#EFEAE0] hover:bg-[#A9803E] transition-colors"
              >
                <Instagram className="size-3.5" />
                <span>View on Instagram</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
};
