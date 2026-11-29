"use client";

import { useEffect, useState } from "react";
import { Check, Copy, CreditCard, ExternalLink, Lock, QrCode, X } from "lucide-react";
import { useAuth, type BillingCycle, type PlanTier } from "@/components/AuthProvider";
import { useLang } from "@/components/LanguageProvider";
import {
  BANK_DETAILS,
  getCheckoutAmountUSD,
  getCheckoutAmountVND,
  getInternationalCheckoutUrl,
  getOrderReference,
  getPayPalCheckoutUrl,
  getPlan,
  getVietQrUrl,
  USD_TO_VND,
} from "@/lib/plans";
import { fixed } from "@/lib/format";
import { SUPPORT_EMAIL } from "@/lib/site";

type Rail = "paypal" | "international" | "vietqr";

export function CheckoutContent({
  planId,
  cycle,
  onClose,
}: {
  planId: PlanTier;
  cycle: BillingCycle;
  onClose?: () => void;
}) {
  const { user } = useAuth();
  const { lang } = useLang();
  const vi = lang === "vi";
  const [rail, setRail] = useState<Rail>("paypal");
  const [emailInput, setEmailInput] = useState(user?.email || "");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (user?.email) setEmailInput(user.email);
  }, [user?.email]);

  const plan = getPlan(planId);
  const amountUsd = getCheckoutAmountUSD(planId, cycle);
  const amountVnd = getCheckoutAmountVND(amountUsd);
  const memo = getOrderReference(planId, emailInput || "you@email.com");
  const vietQrUrl = getVietQrUrl(amountVnd, memo);
  const paypalUrl = getPayPalCheckoutUrl(planId, cycle);
  const internationalUrl = getInternationalCheckoutUrl(planId, cycle);

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {vi ? "Nâng Cấp Gói Thành Viên" : "Upgrade Subscription"}
          </div>
          <h2 className="mt-0.5 text-base font-semibold text-[var(--text-primary)]">
            PipVault {plan.name} ·{" "}
            <span className="font-num text-[#089981]">
              ${fixed(amountUsd, 2)}/{cycle === "annual" ? (vi ? "năm" : "yr") : vi ? "tháng" : "mo"}
            </span>
          </h2>
          <p className="font-num mt-0.5 text-[11px] text-[var(--text-muted)]">
            {cycle === "annual"
              ? vi
                ? "Đã áp dụng giảm 20% theo năm"
                : "20% annual discount applied"
              : vi
                ? "Thanh toán hàng tháng"
                : "Monthly billing"}{" "}
            · ≈ {amountVnd.toLocaleString("en-US")} VND
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout modal"
            className="cursor-pointer rounded-[4px] border border-[var(--border-subtle)] p-1.5 text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* 3-Rail Payment Switcher: PayPal, Global Card, Vietnam VietQR */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setRail("paypal")}
          className={`cursor-pointer rounded-[4px] border p-2.5 text-left ${
            rail === "paypal"
              ? "border-[var(--accent-gold)] bg-[var(--bg-elevated)]"
              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
          }`}
        >
          <span className={`font-serif text-sm font-bold italic ${rail === "paypal" ? "text-[var(--accent-gold)]" : "text-[var(--text-muted)]"}`}>
            PayPal
          </span>
          <div className="mt-1 text-xs font-semibold text-[var(--text-primary)]">PayPal</div>
          <div className="text-[10px] text-[var(--text-muted)]">{vi ? "Quốc tế / Thẻ" : "Global / Card"}</div>
        </button>

        <button
          type="button"
          onClick={() => setRail("international")}
          className={`cursor-pointer rounded-[4px] border p-2.5 text-left ${
            rail === "international"
              ? "border-[var(--accent-gold)] bg-[var(--bg-elevated)]"
              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
          }`}
        >
          <CreditCard size={15} className={rail === "international" ? "text-[var(--accent-gold)]" : "text-[var(--text-muted)]"} />
          <div className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
            {vi ? "Thẻ Quốc Tế" : "Global Card"}
          </div>
          <div className="text-[10px] text-[var(--text-muted)]">Visa, MC, Apple Pay</div>
        </button>

        <button
          type="button"
          onClick={() => setRail("vietqr")}
          className={`cursor-pointer rounded-[4px] border p-2.5 text-left ${
            rail === "vietqr"
              ? "border-[var(--accent-gold)] bg-[var(--bg-elevated)]"
              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]"
          }`}
        >
          <QrCode size={15} className={rail === "vietqr" ? "text-[var(--accent-gold)]" : "text-[var(--text-muted)]"} />
          <div className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
            {vi ? "VietQR (VN)" : "VietQR (VN)"}
          </div>
          <div className="text-[10px] text-[var(--text-muted)]">Techcombank</div>
        </button>
      </div>

      {rail === "paypal" ? (
        <div className="space-y-3 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs">
          <div className="font-semibold text-[var(--text-primary)]">
            {vi ? "Thanh toán nhanh qua PayPal (Hỗ trợ Visa / Mastercard quốc tế)" : "Pay with PayPal (Supports International Visa / Mastercard)"}
          </div>
          <p className="leading-relaxed text-[var(--text-muted)]">
            {vi
              ? "Thanh toán an toàn bằng tài khoản PayPal hoặc thẻ Visa/Mastercard quốc tế. Nhập email tài khoản của bạn vào ghi chú thanh toán để hệ thống kích hoạt gói."
              : "Pay securely in USD via your PayPal balance or international debit/credit card. Include your PipVault account email in the PayPal note for fast activation."}
          </p>

          <div>
            <label htmlFor="pp-email" className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {vi ? "Email tài khoản PipVault của bạn" : "Your PipVault Account Email"}
            </label>
            <input
              id="pp-email"
              type="email"
              placeholder="trader@example.com"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-gold)]"
            />
          </div>

          <div className="flex items-center justify-between gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 py-2">
            <div className="min-w-0">
              <div className="text-[9px] uppercase tracking-wider text-[var(--text-muted)]">
                {vi ? "Ghi chú thanh toán PayPal" : "PayPal Payment Note"}
              </div>
              <div className="font-num truncate text-[11px] font-semibold text-[var(--text-primary)]">{memo}</div>
            </div>
            <button
              type="button"
              onClick={() => copy("pp-memo", memo)}
              aria-label="Copy PayPal Note"
              className="shrink-0 cursor-pointer rounded-[3px] border border-[var(--border-subtle)] p-1 text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
            >
              {copiedKey === "pp-memo" ? <Check size={11} className="text-[#089981]" /> : <Copy size={11} />}
            </button>
          </div>

          {paypalUrl ? (
            <a
              href={paypalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#0070BA] py-2.5 text-xs font-semibold text-white hover:bg-[#005EA6]"
            >
              {vi ? `Thanh toán $${fixed(amountUsd, 2)} USD qua PayPal` : `Pay $${fixed(amountUsd, 2)} USD with PayPal`}{" "}
              <ExternalLink size={13} />
            </a>
          ) : (
            <div className="rounded-[4px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3 text-[11px] leading-relaxed text-[var(--text-muted)]">
              {vi ? "Chưa cấu hình tài khoản PayPal. Thêm " : "PayPal not configured yet. Set "}
              <code className="font-mono text-[var(--text-primary)]">NEXT_PUBLIC_PAYPAL_ME_USERNAME</code>{" "}
              {vi ? "(ví dụ tên PayPal.me của bạn) vào Vercel / " : "(your PayPal.me handle) in Vercel / "}
              <code className="font-mono">.env.local</code>.
            </div>
          )}
        </div>
      ) : rail === "international" ? (
        <div className="space-y-3 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs">
          <div className="font-semibold text-[var(--text-primary)]">
            Global Checkout (Visa, Mastercard, Apple Pay &amp; PayPal)
          </div>
          <p className="leading-relaxed text-[var(--text-muted)]">
            Pay securely in USD/EUR/GBP via PayPal, Dodo Payments, or Paddle. International payouts settle directly to
            Techcombank Vietnam (SWIFT{" "}
            <span className="font-num text-[var(--text-primary)]">{BANK_DETAILS.swiftCode}</span>).
          </p>

          {internationalUrl ? (
            <a
              href={internationalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[var(--accent-gold)] py-2.5 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
            >
              Pay ${fixed(amountUsd, 2)} USD Securely <ExternalLink size={13} />
            </a>
          ) : (
            <div className="space-y-2">
              <div className="rounded-[4px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3 text-[11px] leading-relaxed text-[var(--text-muted)]">
                Checkout URL not yet configured. Set{" "}
                <code className="font-mono text-[var(--text-primary)]">
                  NEXT_PUBLIC_CHECKOUT_{planId.toUpperCase()}_URL
                </code>{" "}
                in <code className="font-mono">.env.local</code> (supports PayPal, Dodo Payments, or Paddle links).
              </div>
              <button
                type="button"
                onClick={() => setRail("vietqr")}
                className="w-full cursor-pointer rounded-[4px] border border-[var(--accent-gold)] py-2 text-xs font-semibold text-[var(--accent-gold)] hover:bg-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)]"
              >
                Or Pay via Vietnam VietQR (Techcombank)
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs">
          <div>
            <label htmlFor="vietqr-email" className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Your Account Email (included in transfer memo for auto-activation)
            </label>
            <input
              id="vietqr-email"
              type="email"
              placeholder="trader@example.com"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-gold)]"
            />
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div className="flex flex-col items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-white p-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={vietQrUrl}
                alt={`VietQR Techcombank ${BANK_DETAILS.accountNumber}`}
                className="h-44 w-44 object-contain"
              />
              <span className="mt-1 text-[10px] font-medium text-[#131722]">Techcombank · VietQR Instant</span>
            </div>

            <div className="space-y-1.5">
              {[
                { k: "bank", label: "Bank", val: "Techcombank (TCB)" },
                { k: "acc", label: "Account Number", val: BANK_DETAILS.accountNumber },
                { k: "holder", label: "Account Holder", val: BANK_DETAILS.accountHolder },
                { k: "vnd", label: "Amount (VND)", val: `${amountVnd.toLocaleString("en-US")} VND`, raw: String(amountVnd) },
                { k: "memo", label: "Transfer Memo", val: memo },
              ].map((row) => (
                <div
                  key={row.k}
                  className="flex items-center justify-between gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 py-1.5"
                >
                  <div className="min-w-0">
                    <div className="text-[9px] uppercase tracking-wider text-[var(--text-muted)]">{row.label}</div>
                    <div className="font-num truncate text-[11px] font-semibold text-[var(--text-primary)]">
                      {row.val}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(row.k, row.raw ?? row.val)}
                    aria-label={`Copy ${row.label}`}
                    className="shrink-0 cursor-pointer rounded-[3px] border border-[var(--border-subtle)] p-1 text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
                  >
                    {copiedKey === row.k ? <Check size={11} className="text-[#089981]" /> : <Copy size={11} />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
            Rate: 1 USD ≈ {USD_TO_VND.toLocaleString("en-US")} VND. Ready for automatic verification via SePay/Casso
            webhook (<code className="font-mono">/api/webhooks/sepay</code>). Need manual activation? Email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[var(--accent-gold)] hover:underline">
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </div>
      )}

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--text-muted)]">
        <Lock size={11} />
        <span>Core calculators remain 100% free forever — no login or card required.</span>
      </div>
    </div>
  );
}

export default function CheckoutModal({
  open,
  planId,
  cycle,
  onClose,
}: {
  open: boolean;
  planId: PlanTier;
  cycle: BillingCycle;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <CheckoutContent planId={planId} cycle={cycle} onClose={onClose} />
      </div>
    </div>
  );
}
