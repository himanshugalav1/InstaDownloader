import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "InstaDown's privacy policy — what data we collect and how we use it.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  const lastUpdated = "December 10, 2024";
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-white mb-2">Privacy Policy</h1>
      <p className="text-xs text-zinc-600 mb-10">Last updated: {lastUpdated}</p>

      <div className="space-y-8 text-zinc-400 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-white mb-3">1. Overview</h2>
          <p>
            InstaDown ("we," "us," "our") is committed to protecting your privacy. This policy explains
            what information we collect, how we use it, and your rights. By using InstaDown, you agree
            to this policy.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">2. Information We Collect</h2>
          <p className="mb-3"><strong className="text-zinc-300">URLs you submit:</strong> When you paste an Instagram URL and click Download, we receive and process that URL to resolve the media. We do not store these URLs after your session ends, except as noted below under caching.</p>
          <p className="mb-3"><strong className="text-zinc-300">Server-side caching:</strong> Resolved media URLs are cached on our servers for up to 20 minutes using an in-memory cache. This is done purely for performance — if multiple users request the same post within that window, the cached result is returned without re-fetching. Cached data is not persisted to disk and is discarded automatically.</p>
          <p className="mb-3"><strong className="text-zinc-300">IP addresses:</strong> Your IP address is logged temporarily for rate limiting purposes (to prevent abuse). We do not store IP addresses beyond the current session window.</p>
          <p><strong className="text-zinc-300">Analytics:</strong> We use Vercel Analytics and, optionally, Google Analytics 4 to collect anonymous usage data: page views, referral sources, general device/browser type, and error rates. This data is aggregated and cannot be used to identify individuals.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">3. What We Do Not Collect</h2>
          <ul className="list-disc ml-5 space-y-1.5">
            <li>Your Instagram credentials or account information</li>
            <li>Your name, email address, or contact information</li>
            <li>Payment information (the service is free)</li>
            <li>The media files you download — these stream directly from Instagram's CDN to your device</li>
            <li>Your download history beyond the current browsing session</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">4. Cookies</h2>
          <p>
            InstaDown does not set first-party cookies. If you have Google Analytics enabled (configured
            by the site operator via environment variable), Google Analytics may set its own cookies
            governed by Google's privacy policy. Vercel Analytics is cookieless and privacy-friendly.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">5. Third-Party Services</h2>
          <p className="mb-3">We use the following third-party services:</p>
          <ul className="list-disc ml-5 space-y-1.5">
            <li><strong className="text-zinc-300">Vercel:</strong> Hosting provider. See Vercel's privacy policy at vercel.com/legal/privacy-policy.</li>
            <li><strong className="text-zinc-300">Instagram/Meta CDN:</strong> Media files are served from Instagram's CDN servers. By using InstaDown, you interact with Meta's infrastructure subject to Meta's terms.</li>
            <li><strong className="text-zinc-300">Google Analytics (optional):</strong> If enabled, subject to Google's privacy policy.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">6. Children's Privacy</h2>
          <p>InstaDown is not directed at children under 13. We do not knowingly collect data from children.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">7. Changes to This Policy</h2>
          <p>We may update this policy. Changes will be posted on this page with an updated "Last updated" date.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">8. Contact</h2>
          <p>Questions about this privacy policy? Contact us via the About page.</p>
        </section>
      </div>
    </div>
  );
}
