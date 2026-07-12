"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import type { ResolvedMedia, MediaItem } from "@/lib/instagram";

const IG_URL_RE =
  /^https?:\/\/(www\.)?instagram\.com\/(p|reel|reels|tv|stories)\/[\w-]+\/?/;

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: ResolvedMedia }
  | { status: "error"; message: string; code?: number };

// Session-level cache: URL → result (cleared on tab close)
const sessionCache = new Map<string, ResolvedMedia>();

function trackEvent(name: string, props?: Record<string, string>) {
  if (typeof window === "undefined") return;
  // Vercel Analytics custom event
  if ((window as { va?: (e: string, p?: unknown) => void }).va) {
    (window as { va?: (e: string, p?: unknown) => void }).va?.(name, props);
  }
  // GA4 event
  if ((window as { gtag?: (...args: unknown[]) => void }).gtag) {
    (window as { gtag?: (...args: unknown[]) => void }).gtag?.("event", name, props);
  }
}

export function DownloaderWidget() {
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });
  const inputRef = useRef<HTMLInputElement>(null);

  const validate = (val: string) => {
    if (!val) return "Please paste an Instagram URL.";
    if (!IG_URL_RE.test(val.trim()))
      return "That doesn't look like a valid Instagram link.";
    return "";
  };

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = url.trim();
      const err = validate(trimmed);
      if (err) {
        setUrlError(err);
        inputRef.current?.focus();
        return;
      }
      setUrlError("");

      // Check session cache
      if (sessionCache.has(trimmed)) {
        setState({ status: "success", data: sessionCache.get(trimmed)! });
        trackEvent("download_cache_hit", { url: trimmed });
        return;
      }

      setState({ status: "loading" });
      trackEvent("resolve_start", { url: trimmed });

      try {
        const res = await fetch("/api/resolve", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: trimmed }),
        });

        const json = await res.json();

        if (!res.ok) {
          trackEvent("resolve_error", { code: String(res.status) });
          setState({ status: "error", message: json.error || "Something went wrong.", code: res.status });
          return;
        }

        sessionCache.set(trimmed, json);
        setState({ status: "success", data: json });
        trackEvent("resolve_success", { type: json.type });
      } catch {
        setState({ status: "error", message: "Network error. Please check your connection and try again." });
        trackEvent("resolve_error", { code: "network" });
      }
    },
    [url]
  );

  const handlePaste = useCallback((e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").trim();
    if (IG_URL_RE.test(pasted)) {
      setUrlError("");
    }
  }, []);

  const handleDownload = useCallback(async (item: MediaItem, index: number) => {
    trackEvent("download_click", { format: item.format, quality: item.quality });
    try {
      const res = await fetch(`/api/download?url=${encodeURIComponent(item.url)}&format=${item.format}`);
      if (!res.ok) throw new Error("Download failed");
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `instadown-${index + 1}.${item.format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    } catch {
      // Fallback: open in new tab
      window.open(item.url, "_blank");
    }
  }, []);

  const handleReset = () => {
    setUrl("");
    setUrlError("");
    setState({ status: "idle" });
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Input form */}
      <form onSubmit={handleSubmit} noValidate>
        <div className="relative flex gap-2 flex-col sm:flex-row">
          <div className="flex-1 relative">
            {/* Instagram gradient border on input */}
            <div className="absolute inset-0 rounded-xl p-[2px] bg-gradient-to-r from-[#e1306c] via-[#f77737] to-[#fcaf45] pointer-events-none" />
            <input
              ref={inputRef}
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (urlError) setUrlError("");
              }}
              onPaste={handlePaste}
              placeholder="Paste Instagram link here…"
              className="relative w-full rounded-xl bg-[#1a1a1a] text-white placeholder-zinc-500 px-4 py-3.5 text-sm focus:outline-none focus:ring-0 border-0"
              aria-label="Instagram URL"
              aria-describedby={urlError ? "url-error" : undefined}
              autoComplete="off"
              spellCheck={false}
            />
          </div>
          <button
            type="submit"
            disabled={state.status === "loading"}
            className="shrink-0 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#e1306c] to-[#f77737] hover:opacity-90 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {state.status === "loading" ? (
              <span className="flex items-center gap-2">
                <Spinner /> Fetching…
              </span>
            ) : (
              "Download"
            )}
          </button>
        </div>
        {urlError && (
          <p id="url-error" className="mt-2 text-sm text-rose-400" role="alert">
            {urlError}
          </p>
        )}
      </form>

      {/* Loading skeleton */}
      {state.status === "loading" && (
        <div className="mt-6 rounded-2xl bg-[#1a1a1a] border border-[#2a2a2a] p-5 animate-pulse">
          <div className="flex gap-4">
            <div className="w-24 h-24 rounded-xl bg-[#2a2a2a] shrink-0" />
            <div className="flex-1 space-y-3 pt-1">
              <div className="h-3 bg-[#2a2a2a] rounded w-3/4" />
              <div className="h-3 bg-[#2a2a2a] rounded w-1/2" />
              <div className="h-8 bg-[#2a2a2a] rounded-lg w-32 mt-4" />
            </div>
          </div>
        </div>
      )}

      {/* Error state */}
      {state.status === "error" && (
        <div className="mt-6 rounded-2xl bg-rose-950/40 border border-rose-800/40 p-5">
          <div className="flex items-start gap-3">
            <span className="text-rose-400 text-xl mt-0.5" aria-hidden>⚠</span>
            <div className="flex-1">
              <p className="text-rose-300 text-sm font-medium">{state.message}</p>
              {state.code === 422 && (
                <p className="text-rose-400/70 text-xs mt-1">
                  Only publicly accessible posts can be downloaded.
                </p>
              )}
              {state.code === 429 && (
                <p className="text-rose-400/70 text-xs mt-1">
                  Wait a moment before trying again.
                </p>
              )}
            </div>
            <button
              onClick={handleReset}
              className="text-rose-400 hover:text-rose-300 text-xs underline shrink-0"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Success: media preview + download */}
      {state.status === "success" && (
        <div className="mt-6 rounded-2xl bg-[#1a1a1a] border border-[#2a2a2a] overflow-hidden">
          {/* Thumbnail + caption */}
          <div className="flex gap-4 p-5">
            {state.data.thumbnail && (
              <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-[#242424]">
                <Image
                  src={state.data.thumbnail}
                  alt="Media thumbnail"
                  fill
                  className="object-cover"
                  sizes="96px"
                  unoptimized
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <span className="inline-block text-xs font-medium px-2 py-0.5 rounded-full bg-[#2a2a2a] text-zinc-400 capitalize mb-2">
                {state.data.type}
              </span>
              {state.data.caption && (
                <p className="text-zinc-400 text-xs line-clamp-3 leading-relaxed">
                  {state.data.caption}
                </p>
              )}
            </div>
          </div>

          {/* Download options */}
          <div className="border-t border-[#2a2a2a] px-5 py-4 space-y-2">
            {state.data.media.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 py-2"
              >
                <div className="flex items-center gap-2 text-sm text-zinc-300">
                  <span className="text-lg" aria-hidden>
                    {item.format === "mp4" ? "🎬" : "🖼"}
                  </span>
                  <span className="font-medium capitalize">{item.format.toUpperCase()}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-[#2a2a2a] text-zinc-500 uppercase">
                    {item.quality}
                  </span>
                </div>
                <button
                  onClick={() => handleDownload(item, i)}
                  className="shrink-0 px-4 py-1.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#e1306c] to-[#f77737] hover:opacity-90 active:scale-95 transition-all"
                >
                  Download
                </button>
              </div>
            ))}
          </div>

          {/* Reset */}
          <div className="px-5 pb-4">
            <button
              onClick={handleReset}
              className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors underline"
            >
              Download another
            </button>
          </div>
        </div>
      )}

      {/* Trust badges */}
      {state.status === "idle" && (
        <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1.5">
          {["No watermark", "HD quality", "No login required", "Free & unlimited"].map((badge) => (
            <span key={badge} className="flex items-center gap-1 text-xs text-zinc-500">
              <span className="text-emerald-500" aria-hidden>✓</span> {badge}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function Spinner() {
  return (
    <svg
      className="w-4 h-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4z"
      />
    </svg>
  );
}
