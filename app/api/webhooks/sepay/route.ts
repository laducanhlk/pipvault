import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured, upsertUserPlanInDb } from "@/lib/supabase";

/**
 * SePay / Casso Vietnam Bank Transfer Webhook Endpoint.
 * Automatically upgrades the customer's plan in Supabase when Techcombank (8386200920)
 * receives a transfer matching memo: "PIPVAULT PRO <email>" or "PIPVAULT PREMIUM <email>".
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SEPAY_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: "SEPAY_WEBHOOK_SECRET is not configured on this server." },
      { status: 503 },
    );
  }

  const authHeader = req.headers.get("authorization") || "";
  if (authHeader !== `Apikey ${secret}` && authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: { content?: string; transferAmount?: number; accountNumber?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const memo = (body.content || "").trim();
  const match = memo.match(/PIPVAULT\s+(PRO|PREMIUM)\s+(\S+)/i);
  if (!match) {
    return NextResponse.json({ ok: true, matched: false });
  }

  const tier = match[1].toLowerCase() as "pro" | "premium";
  const customerEmail = match[2].toLowerCase();
  const amountVnd = body.transferAmount ?? 0;
  // Infer annual vs monthly from amount (annual > 2,000,000 VND)
  const billingCycle = amountVnd >= 2000000 ? "annual" : "monthly";

  const upgradedInDb = await upsertUserPlanInDb(customerEmail, tier, billingCycle);

  return NextResponse.json({
    ok: true,
    matched: true,
    tier,
    customerEmail,
    billingCycle,
    amountVnd,
    supabaseConfigured: isSupabaseConfigured,
    upgradedInDb,
  });
}
