import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { assertSameOrigin, checkRateLimit, readJsonBodySafe } from "@/lib/security";
import { deleteTradeInDb, getTradesFromDb, getUserPlanFromDb, isSupabaseConfigured, upsertTradeInDb } from "@/lib/supabase";
import type { JournalTrade, TradeOutcome, TradeSide } from "@/lib/journal";

const VALID_ID = /^[a-zA-Z0-9_-]{4,64}$/;
const VALID_SIDES: TradeSide[] = ["long", "short"];
const VALID_OUTCOMES: TradeOutcome[] = ["open", "win", "loss", "breakeven"];

function sanitizeTrade(raw: unknown): JournalTrade | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.id !== "string" || !VALID_ID.test(r.id)) return null;
  if (typeof r.instrument !== "string" || !/^[A-Z0-9/]{3,16}$/.test(r.instrument)) return null;
  if (!VALID_SIDES.includes(r.side as TradeSide)) return null;
  if (!VALID_OUTCOMES.includes(r.outcome as TradeOutcome)) return null;

  const numField = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);

  return {
    id: r.id,
    createdAt: typeof r.createdAt === "string" ? r.createdAt.slice(0, 32) : new Date().toISOString(),
    instrument: r.instrument,
    side: r.side as TradeSide,
    lots: Math.max(0, Math.min(10000, numField(r.lots))),
    stopLossPips: Math.max(0, Math.min(100000, numField(r.stopLossPips))),
    riskAmount: Math.max(0, Math.min(1e9, numField(r.riskAmount))),
    currencySymbol: typeof r.currencySymbol === "string" ? r.currencySymbol.slice(0, 4) : "$",
    outcome: r.outcome as TradeOutcome,
    rMultiple: Math.max(-100, Math.min(1000, numField(r.rMultiple))),
    pnl: Math.max(-1e9, Math.min(1e9, numField(r.pnl))),
    notes: typeof r.notes === "string" ? r.notes.slice(0, 300) : "",
  };
}

export async function GET(req: NextRequest) {
  const limited = checkRateLimit(req, "api:journal:get", 30, 60_000);
  if (limited) return limited;

  const session = await auth();
  const email = session?.user?.email;
  if (!email) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const plan = await getUserPlanFromDb(email);
  if (plan === "standard") {
    return NextResponse.json(
      { ok: false, cloudSynced: false, error: "Cloud Trade Journal sync requires PipVault Pro or Premium." },
      { status: 403 },
    );
  }
  if (!isSupabaseConfigured) {
    return NextResponse.json({ cloudSynced: false, trades: null });
  }
  const trades = await getTradesFromDb<JournalTrade>(email);
  return NextResponse.json({ cloudSynced: true, trades: trades ?? [] });
}

export async function POST(req: NextRequest) {
  const csrf = assertSameOrigin(req);
  if (csrf) return csrf;
  const limited = checkRateLimit(req, "api:journal:post", 20, 60_000);
  if (limited) return limited;

  const session = await auth();
  const email = session?.user?.email;
  if (!email) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const plan = await getUserPlanFromDb(email);
  if (plan === "standard") {
    return NextResponse.json(
      { ok: false, cloudSynced: false, error: "Cloud Trade Journal sync requires PipVault Pro or Premium." },
      { status: 403 },
    );
  }

  const body = await readJsonBodySafe<{ trade?: unknown }>(req, 4096);
  const trade = sanitizeTrade(body?.trade);
  if (!trade) {
    return NextResponse.json({ ok: false, error: "Invalid trade payload." }, { status: 400 });
  }
  if (!isSupabaseConfigured) {
    return NextResponse.json({ cloudSynced: false, ok: true });
  }

  const ok = await upsertTradeInDb(email, trade.id, trade);
  return NextResponse.json({ cloudSynced: true, ok });
}

export async function DELETE(req: NextRequest) {
  const csrf = assertSameOrigin(req);
  if (csrf) return csrf;
  const limited = checkRateLimit(req, "api:journal:del", 20, 60_000);
  if (limited) return limited;

  const session = await auth();
  const email = session?.user?.email;
  if (!email) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const plan = await getUserPlanFromDb(email);
  if (plan === "standard") {
    return NextResponse.json(
      { ok: false, cloudSynced: false, error: "Cloud Trade Journal sync requires PipVault Pro or Premium." },
      { status: 403 },
    );
  }

  const id = req.nextUrl.searchParams.get("id") || "";
  if (!VALID_ID.test(id)) {
    return NextResponse.json({ ok: false, error: "Invalid trade id." }, { status: 400 });
  }
  if (!isSupabaseConfigured) {
    return NextResponse.json({ cloudSynced: false, ok: true });
  }
  const ok = await deleteTradeInDb(email, id);
  return NextResponse.json({ cloudSynced: true, ok });
}
