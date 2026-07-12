import Link from "next/link";
import { DownloaderWidget } from "./DownloaderWidget";
import { FAQSection } from "./FAQSection";
import { JsonLd } from "./JsonLd";

type Step = { title: string; desc: string };
type FAQ = { q: string; a: string };
type RelatedLink = { href: string; label: string };

type Props = {
  h1: string;
  intro: string;
  steps: Step[];
  faqs: FAQ[];
  related: RelatedLink[];
  siteUrl?: string;
  canonicalPath: string;
};

export function DownloaderPage({ h1, intro, steps, faqs, related, siteUrl, canonicalPath }: Props) {
  const url = siteUrl || process.env.NEXT_PUBLIC_SITE_URL || "https://instadown.app";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: h1,
          url: `${url}${canonicalPath}`,
          description: intro.slice(0, 160),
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
      <section className="relative pt-16 pb-12 px-4 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#e1306c]/8 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight mb-4">
            {h1}
          </h1>
          <p className="text-zinc-400 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            {intro}
          </p>
          <DownloaderWidget />
        </div>
      </section>

      {/* How to use */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <h2 className="text-xl font-bold text-white mb-7">How to use</h2>
        <ol className="space-y-4">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-4 items-start">
              <span className="shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#e1306c] to-[#f77737] flex items-center justify-center text-white font-bold text-sm">
                {i + 1}
              </span>
              <div>
                <p className="text-white font-medium text-sm">{s.title}</p>
                <p className="text-zinc-500 text-xs mt-0.5 leading-relaxed">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Benefits */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {["No watermark", "HD quality", "No login required", "Free & unlimited"].map((b) => (
            <div
              key={b}
              className="flex flex-col items-center gap-1.5 p-4 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] text-center"
            >
              <span className="text-emerald-400 text-xl" aria-hidden>✓</span>
              <span className="text-sm font-medium text-zinc-300">{b}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-xl font-bold text-white mb-6">Frequently Asked Questions</h2>
        <FAQSection faqs={faqs} />
      </section>

      {/* Internal links */}
      <section className="max-w-4xl mx-auto px-4 py-6 border-t border-[#1e1e1e]">
        <p className="text-xs text-zinc-600">
          Related:{" "}
          {related.map((r, i) => (
            <span key={r.href}>
              <Link href={r.href} className="text-zinc-500 hover:text-zinc-300 underline">
                {r.label}
              </Link>
              {i < related.length - 1 && " · "}
            </span>
          ))}
        </p>
      </section>
    </>
  );
}
