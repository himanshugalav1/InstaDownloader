/**
 * Simple in-memory rate limiter for Edge/serverless environments.
 * Uses a sliding window per IP address.
 * For production at scale, swap this map for Upstash Redis.
 */

type WindowEntry = { count: number; resetAt: number };

// Module-level map persists across requests within the same serverless instance
const store = new Map<string, WindowEntry>();

const WINDOW_MS = 60_000; // 1 minute
const MAX_RPM = parseInt(process.env.RATE_LIMIT_RPM ?? "10", 10);

export function checkRateLimit(ip: string): { allowed: boolean; remaining: number; resetIn: number } {
  const now = Date.now();
  const entry = store.get(ip);

  if (!entry || now > entry.resetAt) {
    store.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, remaining: MAX_RPM - 1, resetIn: WINDOW_MS };
  }

  if (entry.count >= MAX_RPM) {
    return { allowed: false, remaining: 0, resetIn: entry.resetAt - now };
  }

  entry.count += 1;
  return { allowed: true, remaining: MAX_RPM - entry.count, resetIn: entry.resetAt - now };
}
