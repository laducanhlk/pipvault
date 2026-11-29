import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, escapeHtml, readJsonBodySafe, safeSecretEqual } from "@/lib/security";

type TelegramUpdate = {
  message?: {
    text?: string;
    chat?: {
      id?: number;
      type?: string;
      first_name?: string;
    };
  };
};

const VALID_CHAT_ID = /^-?\d{5,20}$/;

/**
 * Telegram Bot Webhook:
 * Automatically replies to /start, /id, or /help with the user's Chat ID
 * (tap-to-copy <code> block) so traders can connect PipVault Prop Tracker in 10 seconds.
 *
 * Register webhook once after deploy:
 * https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://pipvault.online/api/webhooks/telegram
 * (Optionally append &secret_token=<TELEGRAM_WEBHOOK_SECRET> if configured in Vercel.)
 */
export async function POST(req: NextRequest) {
  const limited = checkRateLimit(req, "webhook:telegram", 60, 60_000);
  if (limited) return limited;

  const expectedSecret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
  if (expectedSecret) {
    const provided = req.headers.get("x-telegram-bot-api-secret-token") || "";
    if (!safeSecretEqual(provided, expectedSecret)) {
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
    }
  }

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  if (!token) {
    return NextResponse.json({ ok: true });
  }

  const update = await readJsonBodySafe<TelegramUpdate>(req, 16_384);
  const chatIdNum = update?.message?.chat?.id;
  if (typeof chatIdNum !== "number" || !Number.isFinite(chatIdNum)) {
    return NextResponse.json({ ok: true });
  }

  const chatId = String(Math.trunc(chatIdNum));
  if (!VALID_CHAT_ID.test(chatId)) {
    return NextResponse.json({ ok: true });
  }

  const text = (update?.message?.text || "").trim();
  const cmd = text.split(/\s+/)[0]?.toLowerCase() || "";
  const firstName = escapeHtml((update?.message?.chat?.first_name || "Trader").slice(0, 48));

  const reply =
    cmd === "/id" || cmd === "/chatid"
      ? [
          `<b>PipVault Risk Alert</b>`,
          ``,
          `Your Telegram Chat ID (tap to copy):`,
          `<code>${chatId}</code>`,
        ].join("\n")
      : [
          `<b>Welcome to PipVault Risk Alert, ${firstName}!</b>`,
          ``,
          `Your Telegram Chat ID (tap to copy):`,
          `<code>${chatId}</code>`,
          ``,
          `<b>English:</b> Paste this Chat ID into <a href="https://pipvault.online/prop-tracker">pipvault.online/prop-tracker</a> to receive instant Prop Firm drawdown alerts.`,
          ``,
          `<b>Tiếng Việt:</b> Chạm vào dãy số trên để copy, rồi dán vào ô <b>Telegram Chat ID</b> tại <a href="https://pipvault.online/prop-tracker">pipvault.online/prop-tracker</a> để bật cảnh báo Drawdown.`,
        ].join("\n");

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: reply,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
  } catch {
    // Always return 200 to Telegram so it does not loop retries on transient network blips
  }

  return NextResponse.json({ ok: true });
}
