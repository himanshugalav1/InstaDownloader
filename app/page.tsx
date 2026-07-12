import type { Metadata } from "next";
import Link from "next/link";
import { DownloaderWidget } from "@/components/DownloaderWidget";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Free Instagram Downloader – Reels, Videos, Photos & Stories",
  description:
    "Download Instagram Reels, videos, photos, stories and carousels instantly in HD quality. No watermark, no login, completely free.",
  alternates: { canonical: "/" },
};

const faqs = [
  {
    q: "Is InstaDown free to use?",
    a: "Yes, completely free with no hidden charges, subscriptions, or download limits.",
  },
  {
    q: "Do I need to create an account?",
    a: "No account or login is required. Just paste the Instagram URL and download.",
  },
  {
    q: "Does InstaDown add a watermark to downloads?",
    a: "Never. You get the original media file exactly as uploaded by the creator, with no watermarks or modifications.",
  },
  {
    q: "Can I download private Instagram posts?",
    a: "No. InstaDown can only process publicly accessible content. Private accounts and posts require the account owner's permission.",
  },
  {
    q: "What types of Instagram content can I download?",
    a: "You can download Reels, regular video posts, photos, Stories, carousels (multiple images/videos in a single post), and IGTV videos.",
  },
  {
    q: "Is it safe to use?",
    a: "Yes. We never ask for your Instagram credentials, store your URLs permanently, or access your account in any way.",
  },
];

const tools = [
  { href: "/instagram-reels-downloader", label: "Reels Downloader", icon: "🎬", desc: "Save Instagram Reels in HD" },
  { href: "/instagram-video-downloader", label: "Video Downloader", icon: "▶️", desc: "Download any IG video post" },
  { href: "/instagram-photo-downloader", label: "Photo Downloader", icon: "🖼", desc: "Save photos in full quality" },
  { href: "/instagram-story-downloader", label: "Story Downloader", icon: "⏱", desc: "Download stories before they expire" },
  { href: "/instagram-carousel-downloader", label: "Carousel Downloader", icon: "🗂", desc: "Download all slides at once" },
];

export default function HomePage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://instadown.app";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "InstaDown",
          url: siteUrl,
          description: "Free Instagram downloader for Reels, videos, photos, stories and carousels.",
          applicationCategory: "UtilityApplication",
          operatingSystem: "All",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />

      {/* Hero */}
      <section className="relative pt-20 pb-16 px-4 text-center overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#e1306c]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#e1306c]/10 text-[#e1306c] border border-[#e1306c]/20 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e1306c] animate-pulse" />
            Free & Unlimited
          </span>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-4">
            Instagram Downloader —{" "}
            <span className="gradient-text">Reels, Photos & Videos</span>
          </h1>

          <p className="text-zinc-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Paste any Instagram link below and download the media in original HD quality
            — no watermark, no login, no limits.
          </p>

          <DownloaderWidget />
        </div>
      </section>

      {/* Tools grid */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">
          What do you want to download?
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {tools.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group flex flex-col items-center gap-2 p-4 rounded-2xl bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#e1306c]/40 hover:bg-[#1e1217] transition-all text-center"
            >
              <span className="text-3xl" aria-hidden>{t.icon}</span>
              <span className="text-sm font-semibold text-white">{t.label}</span>
              <span className="text-xs text-zinc-500">{t.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-white text-center mb-10">
          How to download Instagram content
        </h2>
        <ol className="grid sm:grid-cols-3 gap-6">
          {[
            { step: "1", title: "Copy the link", desc: "Open Instagram, tap the three dots on any post or reel, and select 'Copy Link'." },
            { step: "2", title: "Paste it here", desc: "Come back to InstaDown and paste the link into the input field above." },
            { step: "3", title: "Download in HD", desc: "Hit Download, preview the media, then save it to your device in original quality." },
          ].map((s) => (
            <li key={s.step} className="flex flex-col items-center text-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#e1306c] to-[#f77737] flex items-center justify-center text-white font-bold text-sm shrink-0">
                {s.step}
              </div>
              <h3 className="text-white font-semibold">{s.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Benefits */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { icon: "🏆", title: "HD Quality", desc: "We fetch the highest resolution available — the exact file Instagram stores on their servers." },
            { icon: "🔒", title: "Private & Secure", desc: "We don't store your URLs, don't access your account, and never ask for credentials." },
            { icon: "⚡", title: "Lightning Fast", desc: "Media URLs are resolved in seconds. No queues, no waiting, no email confirmation." },
            { icon: "📱", title: "Works on All Devices", desc: "Fully responsive — use it on your phone, tablet, or desktop with the same experience." },
          ].map((b) => (
            <div key={b.title} className="flex gap-4 p-5 rounded-2xl bg-[#1a1a1a] border border-[#2a2a2a]">
              <span className="text-2xl shrink-0" aria-hidden>{b.icon}</span>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">{b.title}</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">
          Frequently Asked Questions
        </h2>
        <FAQSection faqs={faqs} />

        <div className="mt-8 text-center">
          <Link href="/faq" className="text-sm text-[#e1306c] hover:underline">
            View all FAQs →
          </Link>
        </div>
      </section>

      {/* Internal links */}
      <section className="max-w-4xl mx-auto px-4 py-8 border-t border-[#1e1e1e]">
        <p className="text-xs text-zinc-600 text-center">
          Related tools:{" "}
          {tools.map((t, i) => (
            <span key={t.href}>
              <Link href={t.href} className="text-zinc-500 hover:text-zinc-300 underline">
                {t.label}
              </Link>
              {i < tools.length - 1 && " · "}
            </span>
          ))}
        </p>
      </section>
    </>
  );
}
