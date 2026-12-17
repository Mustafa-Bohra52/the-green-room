export interface ParsedInstagramUrl {
  permalink: string;
  mediaType: "post" | "reel";
  shortcode: string;
}

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: (target?: HTMLElement) => void;
      };
    };
  }
}

const INSTAGRAM_URL_REGEX =
  /^https?:\/\/(?:www\.)?(?:instagram\.com|instagr\.am)\/(?:[^/]+\/)?(p|reel|tv)\/([A-Za-z0-9_-]+)/i;

/**
 * Normalizes any Instagram post, reel, or IGTV URL into a canonical permalink
 * suitable for Instagram's embed.js blockquote widget.
 */
export function parseInstagramUrl(rawUrl: string): ParsedInstagramUrl | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const match = trimmed.match(INSTAGRAM_URL_REGEX);
  if (!match) return null;

  const type = match[1].toLowerCase();
  const shortcode = match[2];

  return {
    permalink: `https://www.instagram.com/${type}/${shortcode}/`,
    mediaType: type === "reel" ? "reel" : "post",
    shortcode,
  };
}

let embedScriptPromise: Promise<void> | null = null;

/**
 * Loads Instagram's official embed.js script once and resolves when ready.
 */
export function loadInstagramEmbedScript(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Instagram embeds require a browser environment."));
  }

  if (window.instgrm?.Embeds) {
    return Promise.resolve();
  }

  if (embedScriptPromise) {
    return embedScriptPromise;
  }

  embedScriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.getElementById("instagram-embed-script") as HTMLScriptElement | null;
    if (existing) {
      if (window.instgrm?.Embeds) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => {
          embedScriptPromise = null;
          reject(new Error("Failed to load Instagram embed script."));
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.id = "instagram-embed-script";
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.onload = () => resolve();
    script.onerror = () => {
      embedScriptPromise = null;
      reject(new Error("Failed to load Instagram embed script."));
    };
    document.body.appendChild(script);
  });

  return embedScriptPromise;
}

export function processInstagramEmbeds(target?: HTMLElement | null): void {
  try {
    if (target) {
      window.instgrm?.Embeds?.process(target);
    } else {
      window.instgrm?.Embeds?.process();
    }
  } catch {
    // Ignore transient script processing errors; fallback UI handles unrendered embeds.
  }
}
