import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { assertSameOrigin, checkRateLimit, escapeHtml, readJsonBodySafe } from "@/lib/security";
import { getUserPlanFromDb } from "@/lib/supabase";

const VALID_CHAT_ID = /^-?\d{5,20}$/;

/**
 * Sends a Prop Firm Drawdown Risk Alert via Telegram Bot API.
 * Hardened: requires authenticated session, same-origin check, strict rate limit (5/min),
 * validated numeric chatId, and HTML-escaped payload.
 */
export async function POST(req: NextRequest) {
  const csrf = assertSameOrigin(req);
  if (csrf) return csrf;
  const limited = checkRateLimit(req, "api:telegram", 5, 60_000);
  if (limited) return limited;

  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.json({ ok: false, error: "Please sign in to send Telegram alerts." }, { status: 401 });
  }

  // Server-side RBAC: Telegram Drawdown Risk Alerts are strictly a Premium feature
  const plan = await getUserPlanFromDb(session.user.email);
  if (plan !== "premium") {
    return NextResponse.json(
      { ok: false, error: "Telegram Risk Alerts require a PipVault Premium plan." },
      { status: 403 },
    );
  }

  const body = await readJsonBodySafe<{ chatId?: string; message?: string }>(req, 2048);
  const chatId = (body?.chatId || "").trim();
  const rawMessage = (body?.message || "").trim();

  if (!VALID_CHAT_ID.test(chatId)) {
    return NextResponse.json({ ok: false, error: "Invalid Telegram Chat ID format." }, { status: 400 });
  }
  if (!rawMessage || rawMessage.length > 600) {
    return NextResponse.json({ ok: false, error: "Message must be between 1 and 600 characters." }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    return NextResponse.json(
      { ok: false, error: "Telegram alert service is not configured on this server." },
      { status: 503 },
    );
  }

  // Strip raw HTML tags from client text and re-escape cleanly
  const safeText = escapeHtml(rawMessage.replace(/<\/?[^>]+(>|$)/g, ""));

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: `<b>PipVault Alert</b>\n${safeText}`,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
    const data = (await res.json()) as { ok?: boolean };
    if (!res.ok || !data.ok) {
      return NextResponse.json({ ok: false, error: "Unable to deliver Telegram message." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Alert gateway temporarily unavailable." }, { status: 502 });
  }
}
