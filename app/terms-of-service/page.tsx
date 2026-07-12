import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "InstaDown's terms of service — what you can and can't do with the tool.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsPage() {
  const lastUpdated = "December 10, 2024";
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-white mb-2">Terms of Service</h1>
      <p className="text-xs text-zinc-600 mb-10">Last updated: {lastUpdated}</p>

      <div className="space-y-8 text-zinc-400 text-sm leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-white mb-3">1. Acceptance of Terms</h2>
          <p>
            By using InstaDown ("the Service"), you agree to these Terms of Service. If you do not agree,
            do not use the Service. We reserve the right to update these terms at any time; continued use
            constitutes acceptance.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">2. Description of Service</h2>
          <p>
            InstaDown is a web-based tool that resolves publicly accessible Instagram media URLs and
            facilitates downloading the associated media files to your device. The Service acts as a
            resolver only and does not host, store, or redistribute Instagram media.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">3. Permitted Use</h2>
          <p className="mb-3">You may use the Service to:</p>
          <ul className="list-disc ml-5 space-y-1.5 mb-3">
            <li>Download publicly accessible Instagram content for personal, offline viewing</li>
            <li>Archive your own Instagram content</li>
            <li>Download content you have explicit permission from the creator to download and use</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">4. Prohibited Use</h2>
          <p className="mb-3">You may not use the Service to:</p>
          <ul className="list-disc ml-5 space-y-1.5">
            <li>Download and republish others' content without their permission</li>
            <li>Download content for commercial purposes without appropriate licenses</li>
            <li>Circumvent private account restrictions or access restricted content</li>
            <li>Harass, stalk, or harm any individual using downloaded content</li>
            <li>Automate requests or use bots that abuse the service (rate limits apply)</li>
            <li>Use the Service in any way that violates applicable law</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">5. Intellectual Property</h2>
          <p>
            All Instagram content is owned by its respective creators and is subject to copyright law.
            InstaDown does not claim ownership of any content accessed through the Service. You are
            responsible for ensuring your use of downloaded content complies with applicable copyright
            law and the original creator's rights.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">6. Disclaimer of Warranties</h2>
          <p>
            The Service is provided "as is" without warranties of any kind, express or implied. We do not
            guarantee that the Service will be uninterrupted, error-free, or that downloaded content will
            be available at all times (Instagram may restrict access at any time).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">7. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, InstaDown shall not be liable for any indirect,
            incidental, special, or consequential damages arising from your use of the Service, including
            but not limited to copyright infringement claims related to your use of downloaded content.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">8. Third-Party Platforms</h2>
          <p>
            InstaDown is not affiliated with, endorsed by, or sponsored by Instagram or Meta Platforms, Inc.
            Use of the Service is subject to Instagram's Terms of Use. We make no representations about
            the ongoing availability or legality of accessing Instagram content in any jurisdiction.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-3">9. Governing Law</h2>
          <p>
            These Terms are governed by applicable law. Any disputes arising from use of the Service
            shall be resolved in the appropriate courts of the jurisdiction where InstaDown operates.
          </p>
        </section>
      </div>
    </div>
  );
}
