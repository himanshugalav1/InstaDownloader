import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

// Allowlist: only proxy CDN domains we expect from Instagram
const ALLOWED_HOSTS = [
  "cdninstagram.com",
  "fbcdn.net",
  "scontent.cdninstagram.com",
];

function isAllowedUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ALLOWED_HOSTS.some((h) => parsed.hostname.endsWith(h));
  } catch {
    return false;
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const mediaUrl = searchParams.get("url");
  const format = searchParams.get("format") || "mp4";

  if (!mediaUrl || !isAllowedUrl(mediaUrl)) {
    return NextResponse.json({ error: "Invalid media URL." }, { status: 400 });
  }

  try {
    const upstream = await fetch(mediaUrl, {
      headers: {
        Referer: "https://www.instagram.com/",
        "User-Agent":
          "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
      },
    });

    if (!upstream.ok) {
      return NextResponse.json({ error: "Could not fetch media." }, { status: 502 });
    }

    const contentType =
      upstream.headers.get("content-type") ||
      (format === "mp4" ? "video/mp4" : "image/jpeg");

    return new NextResponse(upstream.body, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="instadown.${format}"`,
        "Cache-Control": "public, max-age=600",
      },
    });
  } catch {
    return NextResponse.json({ error: "Download failed." }, { status: 500 });
  }
}
