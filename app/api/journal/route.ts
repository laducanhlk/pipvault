import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { deleteTradeInDb, getTradesFromDb, isSupabaseConfigured, upsertTradeInDb } from "@/lib/supabase";
import type { JournalTrade } from "@/lib/journal";

export async function GET() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email || !isSupabaseConfigured) {
    return NextResponse.json({ cloudSynced: false, trades: null });
  }
  const trades = await getTradesFromDb<JournalTrade>(email);
  return NextResponse.json({ cloudSynced: true, trades: trades ?? [] });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  const email = session?.user?.email;
  if (!email || !isSupabaseConfigured) {
    return NextResponse.json({ cloudSynced: false, ok: true });
  }
  const body = (await req.json()) as { trade?: JournalTrade };
  if (!body.trade?.id) {
    return NextResponse.json({ ok: false, error: "Invalid trade payload" }, { status: 400 });
  }
  const ok = await upsertTradeInDb(email, body.trade.id, body.trade);
  return NextResponse.json({ cloudSynced: true, ok });
}

export async function DELETE(req: NextRequest) {
  const session = await auth();
  const email = session?.user?.email;
  const id = req.nextUrl.searchParams.get("id");
  if (!email || !id || !isSupabaseConfigured) {
    return NextResponse.json({ cloudSynced: false, ok: true });
  }
  const ok = await deleteTradeInDb(email, id);
  return NextResponse.json({ cloudSynced: true, ok });
}
