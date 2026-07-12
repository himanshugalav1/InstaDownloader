"use client";

import { useState } from "react";

type FAQ = { q: string; a: string };

export function FAQSection({ faqs }: { faqs: FAQ[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-[#1e1e1e]" itemScope itemType="https://schema.org/FAQPage">
      {faqs.map((faq, i) => (
        <div key={i} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
          <button
            className="w-full flex justify-between items-start gap-4 py-4 text-left"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span className="text-sm font-medium text-white leading-snug" itemProp="name">
              {faq.q}
            </span>
            <span
              className={`shrink-0 w-5 h-5 rounded-full border border-[#2a2a2a] flex items-center justify-center text-zinc-400 text-xs transition-transform ${open === i ? "rotate-45" : ""}`}
              aria-hidden
            >
              +
            </span>
          </button>
          {open === i && (
            <div
              className="pb-4 text-sm text-zinc-400 leading-relaxed"
              itemScope
              itemProp="acceptedAnswer"
              itemType="https://schema.org/Answer"
            >
              <span itemProp="text">{faq.a}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
