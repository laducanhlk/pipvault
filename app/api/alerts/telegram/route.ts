import { NextRequest, NextResponse } from "next/server";

/**
 * Sends a Prop Firm Drawdown Risk Alert via Telegram Bot API.
 * Configure TELEGRAM_BOT_TOKEN in .env.local to enable live delivery.
 */
export async function POST(req: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  let body: { chatId?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const chatId = (body.chatId || "").trim();
  const message = (body.message || "").trim();
  if (!chatId || !message) {
    return NextResponse.json({ ok: false, error: "chatId and message are required." }, { status: 400 });
  }

  if (!token) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error: "TELEGRAM_BOT_TOKEN is not configured yet in .env.local.",
      },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    });
    const data = (await res.json()) as { ok?: boolean; description?: string };
    if (!res.ok || !data.ok) {
      return NextResponse.json(
        { ok: false, error: data.description || "Telegram API rejected the message." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true, configured: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to reach Telegram API." }, { status: 502 });
  }
}
