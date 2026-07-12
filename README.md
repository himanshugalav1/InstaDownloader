# InstaDown — Instagram Media Downloader

A free, fast, SEO-optimized Next.js web app for downloading Instagram Reels, videos, photos, stories, and carousels in HD quality.

## Features

- Download Instagram Reels, videos, photos, stories, and carousels
- No watermark, no login required
- HD quality (original resolution from Instagram's CDN)
- Session-level cache (no repeated API calls for same URL)
- Server-side response caching (20-min revalidation via Next.js fetch cache)
- Per-IP rate limiting (10 req/min, configurable)
- Clean error states (private/deleted/rate-limited)
- Full SEO: sitemap, robots.txt, JSON-LD, OG tags, canonical URLs
- Analytics: Vercel Analytics + GA4 via env var
- Fully static landing pages (SSG), interactive widget is client-only

## Tech Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS v4**
- **Vercel** (hosting, analytics)
- **cheerio** (HTML parsing for Instagram media extraction)

## Local Development

### Prerequisites

- Node.js 20+ (use `nvm use 20` or `nvm use 22`)

### Setup

```bash
# Install dependencies
npm install

# Copy env file and fill in values
cp .env.example .env.local

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | Your production URL (e.g. `https://yourdomain.com`) |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics 4 Measurement ID (e.g. `G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | No | Your domain for Plausible Analytics |
| `NEXT_PUBLIC_GSC_VERIFICATION` | No | Google Search Console verification token |
| `RATE_LIMIT_RPM` | No | Requests per minute per IP (default: 10) |

## Deployment on Vercel

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Add environment variables in Vercel's project settings
4. Deploy — Vercel auto-detects Next.js, no extra config needed

The `vercel.json` file sets a 30-second max duration for API routes (needed if Instagram is slow to respond).

## Project Structure

```
app/
  page.tsx                          # Homepage
  instagram-reels-downloader/       # Landing pages
  instagram-video-downloader/
  instagram-photo-downloader/
  instagram-story-downloader/
  instagram-carousel-downloader/
  blog/
    page.tsx                        # Blog index
    [slug]/page.tsx                 # Individual blog posts
  faq/page.tsx
  about/page.tsx
  privacy-policy/page.tsx
  terms-of-service/page.tsx
  api/
    resolve/route.ts                # Main Instagram resolver API
    download/route.ts               # Media proxy (forces file download)
  sitemap.ts                        # Auto-generated sitemap
  robots.ts                         # robots.txt
components/
  DownloaderWidget.tsx              # Core interactive component
  DownloaderPage.tsx                # Reusable landing page template
  Header.tsx / Footer.tsx / NavMenu.tsx
  FAQSection.tsx                    # Accordion FAQ
  Analytics.tsx                     # Vercel + GA4 analytics
  JsonLd.tsx                        # JSON-LD structured data helper
lib/
  instagram.ts                      # Instagram resolver + HTML parser
  rateLimit.ts                      # In-memory rate limiter
  blog.ts                           # Blog post data
```

## How the Instagram Resolver Works

1. Takes an Instagram URL
2. Fetches the page as a mobile browser (User-Agent spoofing)
3. Tries `/?__a=1` for direct JSON response first
4. Falls back to parsing embedded `__additionalDataLoaded` JSON in HTML
5. Falls back to `og:video` / `og:image` meta tags via cheerio
6. Returns media URLs, thumbnail, caption, and content type
7. Retries up to 3 times with exponential backoff on transient errors

**Note:** Instagram frequently changes its internal APIs. If downloads stop working, the resolver in `lib/instagram.ts` is the place to update extraction logic.

## Analytics & Monitoring

- **Vercel Analytics**: Enabled automatically on Vercel (cookieless, privacy-first)
- **Google Analytics 4**: Set `NEXT_PUBLIC_GA_ID` env var
- **Plausible**: Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` env var
- **Custom events tracked**: `resolve_start`, `resolve_success`, `resolve_error`, `download_click`, `download_cache_hit`
- **Health check**: The app has no dedicated `/health` route since Vercel handles uptime. Use [Vercel's status monitoring](https://vercel.com/docs/observability) or an external uptime monitor hitting `/` (returns 200 when healthy).
