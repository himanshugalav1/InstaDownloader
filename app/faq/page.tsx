import type { Metadata } from "next";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "FAQ – Frequently Asked Questions",
  description: "Answers to the most common questions about InstaDown — how it works, what's supported, and how to use it.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  { q: "Is InstaDown completely free?", a: "Yes, InstaDown is 100% free to use with no download limits, no subscriptions, and no hidden charges." },
  { q: "Do I need to create an account or log in?", a: "No account or Instagram login is required. Simply paste the URL and download." },
  { q: "What types of Instagram content can I download?", a: "InstaDown supports Reels, regular video posts, photos, Stories, carousels (multi-image/video posts), and IGTV videos." },
  { q: "Does it add a watermark?", a: "Never. You receive the original media file exactly as stored on Instagram's servers — unmodified and watermark-free." },
  { q: "Can I download from private accounts?", a: "No. Only publicly accessible content can be downloaded. Private account content is inaccessible without authentication." },
  { q: "Why does my download sometimes fail?", a: "The most common reasons are: the post is from a private account, the content has been deleted, or Instagram temporarily blocked the request. Try again after a moment — the system retries automatically." },
  { q: "Is InstaDown safe? Will it harm my device or account?", a: "Yes, it's safe. InstaDown never asks for your Instagram credentials, doesn't install anything on your device, and doesn't access your account in any way." },
  { q: "How do I get the URL of a post or Reel?", a: "On the Instagram app, tap the three-dot menu (⋯) on any post and select 'Copy Link'. On desktop, copy the URL from your browser's address bar." },
  { q: "Can I download HD quality content?", a: "Yes. InstaDown fetches the highest resolution available on Instagram's CDN, which is typically the original quality the creator uploaded." },
  { q: "Does InstaDown store my data or the downloaded media?", a: "InstaDown does not store your media. We briefly cache resolved media URLs on the server for up to 20 minutes to improve speed, but the actual media file is streamed directly from Instagram's servers to your device." },
  { q: "Is it legal to download Instagram content?", a: "For personal, offline use of public content, it's generally accepted. Republishing or commercially using someone else's content without permission is a copyright violation. See our blog post on the legal considerations for a full breakdown." },
  { q: "How many downloads can I do per day?", a: "There's no daily download limit. There is a rate limit of 10 requests per minute per IP to prevent abuse, but normal use will never hit this." },
];

export default function FAQPage() {
  return (
    <>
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
      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-extrabold text-white mb-3">
          Frequently Asked Questions
        </h1>
        <p className="text-zinc-500 mb-10 text-sm">
          Everything you need to know about InstaDown.
        </p>
        <FAQSection faqs={faqs} />
      </div>
    </>
  );
}
