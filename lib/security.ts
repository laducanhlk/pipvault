import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 5000;

/** Extract client IP safely behind Vercel/Cloudflare reverse proxies. */
export function getClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

/**
 * In-memory sliding-window rate limiter to mitigate scraping, API dumping, and brute-force abuse.
 * Returns a 429 NextResponse when exceeded, or null when allowed.
 */
export function checkRateLimit(
  req: NextRequest,
  scope: string,
  limit: number,
  windowMs: number,
): NextResponse | null {
  const now = Date.now();
  const key = `${scope}:${getClientIp(req)}`;

  // Periodic cleanup to prevent unbounded memory growth
  if (buckets.size > MAX_BUCKETS) {
    for (const [k, b] of buckets.entries()) {
      if (b.resetAt <= now) buckets.delete(k);
    }
  }

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }

  if (existing.count >= limit) {
    const retryAfter = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please slow down." },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfter),
          "Cache-Control": "no-store",
        },
      },
    );
  }

  existing.count += 1;
  return null;
}

/** Constant-time string comparison to prevent timing side-channel attacks on secrets. */
export function safeSecretEqual(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * Basic CSRF / Origin verification for state-changing browser API calls.
 * Allows same-origin requests and blocks cross-site POST/DELETE attacks.
 */
export function assertSameOrigin(req: NextRequest): NextResponse | null {
  const origin = req.headers.get("origin");
  if (!origin) return null; // Non-browser or same-origin navigation without Origin header
  const host = req.headers.get("host");
  if (!host) return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });

  try {
    const originHost = new URL(origin).host;
    if (originHost !== host) {
      return NextResponse.json({ ok: false, error: "Cross-origin request blocked." }, { status: 403 });
    }
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid Origin header." }, { status: 403 });
  }
  return null;
}

/** Strip dangerous HTML characters before embedding text in Telegram HTML messages. */
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Enforce a strict JSON body size limit to prevent memory/DoS payload attacks. */
export async function readJsonBodySafe<T>(req: NextRequest, maxBytes = 8192): Promise<T | null> {
  const contentLength = Number(req.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > maxBytes) return null;
  try {
    const text = await req.text();
    if (text.length > maxBytes) return null;
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}
