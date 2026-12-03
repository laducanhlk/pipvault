import { NextRequest, NextResponse } from "next/server";
import { BANK_DETAILS } from "@/lib/plans";
import { checkRateLimit, readJsonBodySafe, safeSecretEqual } from "@/lib/security";
import { upsertUserPlanInDb } from "@/lib/supabase";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Minimum valid VND transfer threshold to prevent 1,000 VND spoofing attacks
const MIN_PRO_VND = 300_000;
const MIN_PREMIUM_VND = 650_000;

/**
 * SePay / Casso Vietnam Bank Transfer Webhook Endpoint.
 * Hardened with: rate limiting, constant-time API key verification, body size cap,
 * Techcombank account validation, minimum VND amount check, and strict email parsing.
 */
export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, "api:webhook:sepay", 20, 60_000);
  if (limited) return limited;

  const secret = process.env.SEPAY_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ ok: false, error: "Service unavailable." }, { status: 503 });
  }

  const authHeader = (req.headers.get("authorization") || "").trim();
  const providedKey = authHeader.replace(/^(Apikey|Bearer)\s+/i, "");
  if (!providedKey || !safeSecretEqual(providedKey, secret)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const body = await readJsonBodySafe<{
    content?: string;
    transferAmount?: number;
    accountNumber?: string;
    transferType?: string;
  }>(req, 4096);

  if (!body) {
    return NextResponse.json({ ok: false, error: "Invalid payload." }, { status: 400 });
  }

  // Only process incoming transfers to the configured Techcombank account
  if (body.transferType && body.transferType.toLowerCase() !== "in") {
    return NextResponse.json({ ok: true, ignored: true });
  }
  if (body.accountNumber && body.accountNumber.trim() !== BANK_DETAILS.accountNumber) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const memo = (body.content || "").trim();
  const match = memo.match(/PIPVAULT\s+(PRO|PREMIUM)\s+([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,24})/i);
  if (!match) {
    return NextResponse.json({ ok: true, matched: false });
  }

  const tier = match[1].toLowerCase() as "pro" | "premium";
  const customerEmail = match[2].toLowerCase();
  if (!EMAIL_RE.test(customerEmail)) {
    return NextResponse.json({ ok: true, matched: false });
  }

  const amountVnd = Number(body.transferAmount ?? 0);
  const minRequired = tier === "premium" ? MIN_PREMIUM_VND : MIN_PRO_VND;
  if (!Number.isFinite(amountVnd) || amountVnd < minRequired) {
    return NextResponse.json({ ok: false, error: "Transfer amount below plan threshold." }, { status: 422 });
  }

  const billingCycle = amountVnd >= 2_500_000 ? "annual" : "monthly";
  const upgraded = await upsertUserPlanInDb(customerEmail, tier, billingCycle);

  return NextResponse.json({
    ok: true,
    matched: true,
    upgraded,
  });
}
