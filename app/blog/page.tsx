import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog – Instagram Downloading Tips & Guides",
  description:
    "Guides and tips on downloading Instagram content responsibly, legally, and in the best quality.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-extrabold text-white mb-3">Blog</h1>
      <p className="text-zinc-500 mb-10 text-sm">
        Guides, tips, and best practices for downloading Instagram content.
      </p>

      <div className="space-y-6">
        {blogPosts.map((post) => (
          <article key={post.slug} className="group">
            <Link href={`/blog/${post.slug}`} className="block p-5 rounded-2xl bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#e1306c]/30 transition-all">
              <div className="flex items-center gap-3 text-xs text-zinc-600 mb-2">
                <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="text-white font-semibold text-base group-hover:text-[#e1306c] transition-colors mb-2 leading-snug">
                {post.title}
              </h2>
              <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2">
                {post.description}
              </p>
              <span className="inline-block mt-3 text-xs text-[#e1306c] font-medium">
                Read more →
              </span>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
