import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts, getBlogPost, getAllSlugs } from "@/lib/blog";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { title: post.title, description: post.description },
  };
}

/** Minimal markdown → HTML for bold, headers, links, paragraphs */
function renderMarkdown(md: string): string {
  return md
    .split("\n\n")
    .map((block) => {
      if (block.startsWith("## ")) {
        const text = block.slice(3);
        return `<h2 class="text-xl font-bold text-white mt-10 mb-4">${text}</h2>`;
      }
      if (block.startsWith("# ")) {
        const text = block.slice(2);
        return `<h3 class="text-lg font-bold text-white mt-8 mb-3">${text}</h3>`;
      }
      // Unordered list
      if (block.startsWith("- ") || block.includes("\n- ")) {
        const items = block
          .split("\n")
          .filter((l) => l.startsWith("- "))
          .map((l) => `<li class="ml-4 list-disc text-zinc-400">${inlineFormat(l.slice(2))}</li>`)
          .join("");
        return `<ul class="space-y-1.5 my-4">${items}</ul>`;
      }
      // Numbered list
      if (/^\d+\. /.test(block) || block.split("\n").some((l) => /^\d+\. /.test(l))) {
        const items = block
          .split("\n")
          .filter((l) => /^\d+\. /.test(l))
          .map((l) => `<li class="ml-4 list-decimal text-zinc-400">${inlineFormat(l.replace(/^\d+\. /, ""))}</li>`)
          .join("");
        return `<ol class="space-y-1.5 my-4">${items}</ol>`;
      }
      if (block.startsWith("**") && block.endsWith("**")) {
        return `<p class="text-zinc-300 font-semibold leading-relaxed my-3">${inlineFormat(block)}</p>`;
      }
      return `<p class="text-zinc-400 leading-relaxed my-4">${inlineFormat(block)}</p>`;
    })
    .join("");
}

function inlineFormat(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-zinc-200 font-semibold">$1</strong>')
    .replace(/`(.*?)`/g, '<code class="bg-[#2a2a2a] text-[#f77737] px-1.5 py-0.5 rounded text-xs">$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-[#e1306c] underline hover:opacity-80">$1</a>');
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://instadown.app";
  const otherPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: `${siteUrl}/blog/${slug}` },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          author: { "@type": "Organization", name: "InstaDown" },
          publisher: { "@type": "Organization", name: "InstaDown", url: siteUrl },
        }}
      />

      <article className="max-w-2xl mx-auto px-4 py-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-zinc-600 mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-zinc-400">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-zinc-400">Blog</Link>
          <span>/</span>
          <span className="text-zinc-500 truncate max-w-[200px]">{post.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 text-xs text-zinc-600 mb-4">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </time>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white leading-tight mb-4">{post.title}</h1>
          <p className="text-zinc-400 text-base leading-relaxed">{post.description}</p>
        </header>

        {/* Content */}
        <div
          className="prose-invert"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
        />

        {/* CTA */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-[#e1306c]/10 to-[#f77737]/10 border border-[#e1306c]/20">
          <p className="text-white font-semibold mb-2">Ready to download?</p>
          <p className="text-zinc-400 text-sm mb-4">
            Use InstaDown to save Instagram content in HD quality, for free.
          </p>
          <Link
            href="/"
            className="inline-block px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#e1306c] to-[#f77737] hover:opacity-90 transition-opacity"
          >
            Try InstaDown Free →
          </Link>
        </div>

        {/* Related posts */}
        {otherPosts.length > 0 && (
          <section className="mt-12">
            <h2 className="text-lg font-bold text-white mb-4">More guides</h2>
            <div className="space-y-3">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="block p-4 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#e1306c]/30 transition-all"
                >
                  <p className="text-sm font-medium text-white">{p.title}</p>
                  <p className="text-xs text-zinc-500 mt-1">{p.readTime}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
