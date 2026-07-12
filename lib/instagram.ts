import * as cheerio from "cheerio";

export type MediaItem = {
  url: string;
  quality: "hd" | "sd";
  format: "mp4" | "jpg";
};

export type ResolvedMedia = {
  type: "reel" | "post" | "story" | "carousel";
  media: MediaItem[];
  thumbnail: string;
  caption: string;
  cached: boolean;
};

export type ResolveError =
  | { code: 400; message: string }
  | { code: 404; message: string }
  | { code: 422; message: string }
  | { code: 503; message: string };

// Instagram URL regex — covers reels, posts, stories, TV
const IG_URL_RE =
  /^https?:\/\/(www\.)?instagram\.com\/(p|reel|reels|tv|stories)\/[\w-]+\/?/;

export function isValidInstagramUrl(url: string): boolean {
  return IG_URL_RE.test(url.trim());
}

/** Infer content type from URL path */
function inferType(url: string): ResolvedMedia["type"] {
  if (/\/reel(s)?\//.test(url)) return "reel";
  if (/\/stories\//.test(url)) return "story";
  if (/\/tv\//.test(url)) return "reel"; // IGTV
  return "post"; // will be upgraded to carousel if multiple media found
}

/** Try to extract media from the embedded __additionalDataLoaded / window.__data JSON */
function extractFromEmbeddedJson(html: string): Partial<ResolvedMedia> | null {
  // Instagram embeds post data in a <script type="application/json"> or in
  // window.__additionalDataLoaded(). We try multiple patterns.
  const patterns = [
    // Newer: <script type="application/json" data-content-id="...">
    /<script type="application\/json" data-content-id[^>]*>([\s\S]*?)<\/script>/,
    // Older: window._sharedData = {...}
    /window\._sharedData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/,
    // Embedded __additionalDataLoaded
    /window\.__additionalDataLoaded\(['"][^'"]+['"],\s*(\{[\s\S]*?\})\);/,
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (!match) continue;
    try {
      const json = JSON.parse(match[1]);
      const media = extractMediaFromJson(json);
      if (media) return media;
    } catch {
      // continue trying
    }
  }
  return null;
}

/** Recursively find media_url_https, video_url, display_url in a JSON blob */
function extractMediaFromJson(json: unknown): Partial<ResolvedMedia> | null {
  if (!json || typeof json !== "object") return null;

  const obj = json as Record<string, unknown>;

  // Try GraphQL media node structure
  const node =
    (obj.graphql as Record<string, unknown> | undefined)?.shortcode_media ||
    ((obj.items as unknown[] | undefined) ?? [])[0] ||
    (obj.data as Record<string, unknown> | undefined)?.xdt_shortcode_v2 ||
    obj.shortcode_media;

  if (node && typeof node === "object") {
    return parseMediaNode(node as Record<string, unknown>);
  }

  // Recurse into all values
  for (const val of Object.values(obj)) {
    const found = extractMediaFromJson(val);
    if (found) return found;
  }
  return null;
}

function parseMediaNode(node: Record<string, unknown>): Partial<ResolvedMedia> {
  const items: MediaItem[] = [];
  const isVideo = node.__typename === "GraphVideo" || node.is_video === true;
  const isCarousel = node.__typename === "GraphSidecar";

  if (isCarousel && Array.isArray((node.edge_sidecar_to_children as { edges?: unknown[] })?.edges)) {
    const edges = (node.edge_sidecar_to_children as { edges: { node: Record<string, unknown> }[] }).edges;
    for (const edge of edges) {
      const child = edge.node;
      if (child.is_video && child.video_url) {
        items.push({ url: child.video_url as string, quality: "hd", format: "mp4" });
      } else if (child.display_url) {
        items.push({ url: child.display_url as string, quality: "hd", format: "jpg" });
      }
    }
  } else if (isVideo && node.video_url) {
    items.push({ url: node.video_url as string, quality: "hd", format: "mp4" });
    // Also add thumbnail as SD option
    if (node.display_url) {
      items.push({ url: node.display_url as string, quality: "sd", format: "jpg" });
    }
  } else if (node.display_url) {
    items.push({ url: node.display_url as string, quality: "hd", format: "jpg" });
  }

  const caption =
    (
      node.edge_media_to_caption as { edges?: { node: { text: string } }[] }
    )?.edges?.[0]?.node?.text ?? "";

  const thumbnail = (node.display_url as string) || "";

  const type: ResolvedMedia["type"] = isCarousel
    ? "carousel"
    : isVideo
    ? "reel"
    : "post";

  return { type, media: items, thumbnail, caption };
}

/** Fetch with a realistic browser UA to reduce bot detection */
async function fetchInstagramPage(url: string): Promise<string> {
  const cleanUrl = url.split("?")[0].replace(/\/$/, "");
  // Add query params Instagram uses for embed/API responses
  const fetchUrl = `${cleanUrl}/?__a=1&__d=dis`;

  const res = await fetch(fetchUrl, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9",
      "Accept-Encoding": "gzip, deflate, br",
      Referer: "https://www.instagram.com/",
      "Sec-Fetch-Dest": "document",
      "Sec-Fetch-Mode": "navigate",
      "Sec-Fetch-Site": "same-origin",
    },
    // Next.js fetch cache: 20 min revalidation across all users for same URL
    next: { revalidate: 1200 },
  });

  if (res.status === 404) {
    throw Object.assign(new Error("Not found"), { code: 404 });
  }
  if (res.status === 403 || res.status === 401) {
    throw Object.assign(new Error("Private content"), { code: 422 });
  }
  if (res.status === 429 || res.status >= 500) {
    throw Object.assign(new Error("Instagram rate limited"), { code: 503 });
  }
  if (!res.ok) {
    throw Object.assign(new Error(`HTTP ${res.status}`), { code: 503 });
  }

  const contentType = res.headers.get("content-type") || "";

  // If Instagram returned JSON directly (/?__a=1 works)
  if (contentType.includes("application/json")) {
    return res.text();
  }

  return res.text();
}

/** Parse the HTML page as fallback using cheerio meta tags */
function extractFromMeta(html: string, url: string): Partial<ResolvedMedia> | null {
  const $ = cheerio.load(html);

  const ogVideo = $('meta[property="og:video"]').attr("content") ||
    $('meta[property="og:video:secure_url"]').attr("content");
  const ogImage = $('meta[property="og:image"]').attr("content");
  const ogDesc = $('meta[property="og:description"]').attr("content") || "";

  if (!ogVideo && !ogImage) return null;

  const items: MediaItem[] = [];
  if (ogVideo) items.push({ url: ogVideo, quality: "hd", format: "mp4" });
  if (ogImage) items.push({ url: ogImage, quality: ogVideo ? "sd" : "hd", format: "jpg" });

  return {
    type: inferType(url),
    media: items,
    thumbnail: ogImage || "",
    caption: ogDesc,
  };
}

/** Main resolver with retry logic */
export async function resolveInstagramUrl(
  url: string
): Promise<ResolvedMedia | ResolveError> {
  const maxAttempts = 3;
  let lastError: Error & { code?: number } = new Error("Unknown error");

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const html = await fetchInstagramPage(url);

      // Try JSON parsing first (when /?__a=1 returns JSON)
      try {
        const json = JSON.parse(html);
        const extracted = extractMediaFromJson(json);
        if (extracted?.media?.length) {
          return {
            type: extracted.type || inferType(url),
            media: extracted.media,
            thumbnail: extracted.thumbnail || "",
            caption: extracted.caption || "",
            cached: false,
          };
        }
      } catch {
        // Not JSON, fall through to HTML parsing
      }

      // Try embedded JSON in HTML
      const fromJson = extractFromEmbeddedJson(html);
      if (fromJson?.media?.length) {
        return {
          type: fromJson.type || inferType(url),
          media: fromJson.media,
          thumbnail: fromJson.thumbnail || "",
          caption: fromJson.caption || "",
          cached: false,
        };
      }

      // Fallback: og:meta tags
      const fromMeta = extractFromMeta(html, url);
      if (fromMeta?.media?.length) {
        return {
          type: fromMeta.type || inferType(url),
          media: fromMeta.media,
          thumbnail: fromMeta.thumbnail || "",
          caption: fromMeta.caption || "",
          cached: false,
        };
      }

      // If we got HTML but couldn't find media, it's likely a private post
      if (html.includes("login") || html.includes("Log in")) {
        return { code: 422, message: "This content is private or requires login to view." };
      }

      return { code: 422, message: "Could not extract media from this post. It may be private or unavailable." };

    } catch (err) {
      lastError = err as Error & { code?: number };
      const code = lastError.code;

      // Don't retry on definitive errors
      if (code === 404 || code === 422) {
        break;
      }

      // Exponential backoff before retry
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 500 * Math.pow(2, attempt - 1)));
      }
    }
  }

  const code = lastError.code;
  if (code === 404) return { code: 404, message: "This post doesn't exist or has been deleted." };
  if (code === 422) return { code: 422, message: "This content is private or unavailable." };
  return { code: 503, message: "Service temporarily busy. Please try again in a moment." };
}
