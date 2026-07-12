"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const tools = [
  { href: "/instagram-reels-downloader", label: "Reels" },
  { href: "/instagram-video-downloader", label: "Videos" },
  { href: "/instagram-photo-downloader", label: "Photos" },
  { href: "/instagram-story-downloader", label: "Stories" },
  { href: "/instagram-carousel-downloader", label: "Carousel" },
];

export function NavMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Desktop nav */}
      <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
        {tools.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
              pathname === t.href
                ? "bg-[#2a2a2a] text-white"
                : "text-zinc-400 hover:text-white hover:bg-[#1e1e1e]"
            }`}
          >
            {t.label}
          </Link>
        ))}
        <Link
          href="/blog"
          className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
            pathname.startsWith("/blog")
              ? "bg-[#2a2a2a] text-white"
              : "text-zinc-400 hover:text-white hover:bg-[#1e1e1e]"
          }`}
        >
          Blog
        </Link>
      </nav>

      {/* Mobile hamburger */}
      <button
        className="md:hidden p-2 text-zinc-400 hover:text-white"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden absolute top-14 left-0 right-0 bg-[#0f0f0f] border-b border-[#1e1e1e] px-4 py-3 flex flex-col gap-1 z-50">
          {tools.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-[#1e1e1e] transition-colors"
            >
              {t.label} Downloader
            </Link>
          ))}
          <Link
            href="/blog"
            onClick={() => setOpen(false)}
            className="px-3 py-2 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-[#1e1e1e] transition-colors"
          >
            Blog
          </Link>
        </div>
      )}
    </>
  );
}
