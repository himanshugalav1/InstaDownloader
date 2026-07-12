import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About InstaDown",
  description: "Learn what InstaDown is, how it works, and the principles behind it.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-white mb-6">About InstaDown</h1>

      <div className="space-y-6 text-zinc-400 text-sm leading-relaxed">
        <p>
          InstaDown is a free, web-based tool for downloading publicly accessible Instagram media
          — Reels, photos, videos, Stories, and carousels — directly to your device in original HD quality.
        </p>

        <p>
          We built InstaDown because downloading Instagram content for personal use shouldn't require
          installing sketchy apps, creating accounts, or watching ads. The tool is deliberately simple:
          paste a link, get your file.
        </p>

        <h2 className="text-xl font-bold text-white mt-8 mb-3">How it works</h2>
        <p>
          When you paste an Instagram URL, our server fetches the public post and extracts the direct
          media URL from Instagram's CDN. This URL is returned to your browser, which then downloads
          the file directly from Instagram's servers. We act purely as a resolver — we don't host,
          store, or redistribute any media files.
        </p>

        <h2 className="text-xl font-bold text-white mt-8 mb-3">Privacy</h2>
        <p>
          We don't ask for your Instagram credentials. We don't store your download history. We don't
          track which URLs you paste beyond anonymous analytics (page views, error rates). Resolved
          media URLs are cached briefly (up to 20 minutes) to speed up repeated requests for the same
          content, then discarded.
        </p>

        <h2 className="text-xl font-bold text-white mt-8 mb-3">Usage guidelines</h2>
        <p>
          InstaDown is intended for downloading publicly accessible content for personal, offline use.
          Please respect creators' rights — don't republish their content without permission, don't use
          it commercially, and don't attempt to download from private accounts.
        </p>

        <div className="mt-8 flex gap-4">
          <Link href="/privacy-policy" className="text-[#e1306c] hover:underline text-sm">
            Privacy Policy
          </Link>
          <Link href="/terms-of-service" className="text-[#e1306c] hover:underline text-sm">
            Terms of Service
          </Link>
          <Link href="/faq" className="text-[#e1306c] hover:underline text-sm">
            FAQ
          </Link>
        </div>
      </div>
    </div>
  );
}
