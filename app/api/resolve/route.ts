import { NextRequest, NextResponse } from "next/server";
import { isValidInstagramUrl, resolveInstagramUrl } from "@/lib/instagram";
import { checkRateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(req: NextRequest) {
  // Rate limiting
  const ip = getClientIp(req);
  const limit = checkRateLimit(ip);

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please slow down.", retryAfter: Math.ceil(limit.resetIn / 1000) },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil(limit.resetIn / 1000)),
          "X-RateLimit-Limit": String(10),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  // Parse & validate body
  let body: { url?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const url = typeof body.url === "string" ? body.url.trim() : "";

  if (!url) {
    return NextResponse.json({ error: "URL is required." }, { status: 400 });
  }

  if (!isValidInstagramUrl(url)) {
    return NextResponse.json(
      { error: "Please enter a valid Instagram URL (post, reel, story, or video)." },
      { status: 400 }
    );
  }

  // Resolve
  const result = await resolveInstagramUrl(url);

  // Check if it's an error result
  if ("code" in result) {
    return NextResponse.json({ error: result.message }, { status: result.code });
  }

  return NextResponse.json(result, {
    headers: {
      "X-RateLimit-Remaining": String(limit.remaining),
      "Cache-Control": "no-store",
    },
  });
}
