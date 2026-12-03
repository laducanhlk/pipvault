"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, CreditCard, QrCode, ShieldCheck } from "lucide-react";
import { useAuth, type BillingCycle, type PlanTier } from "@/components/AuthProvider";
import { useLang } from "@/components/LanguageProvider";
import CheckoutModal from "@/components/CheckoutModal";
import { ANNUAL_DISCOUNT_PCT, PLANS } from "@/lib/plans";
import { fixed } from "@/lib/format";

export default function PricingView() {
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [modalPlan, setModalPlan] = useState<PlanTier | null>(null);
  const { user } = useAuth();
  const { lang, t } = useLang();

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-num rounded-[4px] border border-[#089981] bg-[var(--bg-panel)] px-2 py-0.5 text-[11px] font-medium text-[#089981]">
            ANNUAL BILLING · SAVE {ANNUAL_DISCOUNT_PCT}%
          </span>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            All core calculators are 100% free without login. Upgrade only for cloud sync, exports, and prop-desk tools.
          </p>
        </div>

        <div className="inline-flex rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-1">
          <button
            type="button"
            onClick={() => setCycle("monthly")}
            className={`cursor-pointer rounded-[3px] px-3 py-1.5 text-xs font-medium ${
              cycle === "monthly"
                ? "bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {t("monthly")}
          </button>
          <button
            type="button"
            onClick={() => setCycle("annual")}
            className={`cursor-pointer rounded-[3px] px-3 py-1.5 text-xs font-medium ${
              cycle === "annual"
                ? "bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {t("annual")} <span className="font-num ml-1 text-[11px] opacity-90">(-{ANNUAL_DISCOUNT_PCT}%)</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const isCurrent = (user?.plan ?? "standard") === plan.id;
          const displayPrice = cycle === "annual" ? plan.annualMonthlyPrice : plan.monthlyPrice;
          const isFree = plan.monthlyPrice === 0;

          return (
            <section
              key={plan.id}
              className={`luxury-card luxury-card-hover flex flex-col rounded-md p-5 ${
                plan.highlight ? "border-[var(--accent-gold)]" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-[var(--text-primary)]">{plan.name}</h2>
                {plan.badge && (
                  <span
                    className={`rounded-[3px] border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                      plan.highlight
                        ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]"
                        : "border-[#089981] text-[#089981]"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}
              </div>
              <p className="mt-1.5 min-h-[36px] text-xs leading-relaxed text-[var(--text-muted)]">
                {lang === "vi" ? plan.taglineVi : plan.tagline}
              </p>

              <div className="mt-4 border-y border-[var(--border-subtle)] py-4">
                <div className="flex items-baseline gap-1">
                  <span className="font-num text-3xl font-bold text-[var(--text-primary)]">
                    ${isFree ? "0" : fixed(displayPrice, 2)}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{lang === "vi" ? "/ tháng" : "/ month"}</span>
                </div>
                {!isFree && cycle === "annual" ? (
                  <div className="font-num mt-1 text-xs text-[#089981]">
                    {lang === "vi"
                      ? `Thanh toán $${fixed(plan.annualTotal, 2)}/năm · Tiết kiệm ${ANNUAL_DISCOUNT_PCT}%`
                      : `Billed $${fixed(plan.annualTotal, 2)}/yr · Save ${ANNUAL_DISCOUNT_PCT}%`}
                  </div>
                ) : !isFree ? (
                  <div className="font-num mt-1 text-xs text-[var(--text-muted)]">
                    {lang === "vi"
                      ? `Hoặc $${fixed(plan.annualMonthlyPrice, 2)}/tháng ($${fixed(plan.annualTotal, 2)}/năm) khi trả theo năm`
                      : `Or $${fixed(plan.annualMonthlyPrice, 2)}/mo ($${fixed(plan.annualTotal, 2)}/yr) billed annually`}
                  </div>
                ) : (
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {lang === "vi" ? "Miễn phí mãi mãi · Không cần đăng nhập" : "Free forever · No login required"}
                  </div>
                )}
              </div>

              <ul className="mt-4 flex-1 space-y-2.5 text-xs text-[var(--text-body)]">
                {(lang === "vi" ? plan.featuresVi : plan.features).map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check size={14} className="mt-0.5 shrink-0 text-[#089981]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                {isFree ? (
                  <Link
                    href="/"
                    className="luxury-pill block w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2 text-center text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                  >
                    {t("use_free")}
                  </Link>
                ) : isCurrent ? (
                  <div className="w-full rounded-[4px] border border-[#089981] bg-[var(--bg-canvas)] py-2 text-center text-xs font-semibold text-[#089981]">
                    {t("active_plan")}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setModalPlan(plan.id)}
                    className={`w-full cursor-pointer rounded-[4px] py-2 text-center text-xs font-semibold ${
                      plan.highlight
                        ? "luxury-btn-gold bg-[var(--accent-gold)] text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
                        : "luxury-pill border border-[var(--accent-gold)] bg-[var(--bg-canvas)] text-[var(--accent-gold)] hover:bg-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)]"
                    }`}
                  >
                    {t("upgrade_to")} {plan.name}
                  </button>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <div className="grid gap-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4 sm:grid-cols-2">
        <div className="flex items-start gap-2.5 text-xs">
          <CreditCard size={16} className="mt-0.5 shrink-0 text-[var(--accent-gold)]" />
          <div>
            <div className="font-semibold text-[var(--text-primary)]">
              {lang === "vi" ? "PayPal & Thẻ Quốc Tế (Visa / Mastercard)" : "PayPal & International Cards (Visa / Mastercard)"}
            </div>
            <p className="mt-0.5 text-[var(--text-muted)]">
              {lang === "vi"
                ? "Thanh toán toàn cầu bằng USD qua PayPal hoặc thẻ ghi nợ/tín dụng quốc tế Visa, Mastercard."
                : "Pay globally in USD via PayPal balance or international Visa and Mastercard debit/credit cards."}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2.5 text-xs">
          <QrCode size={16} className="mt-0.5 shrink-0 text-[#089981]" />
          <div>
            <div className="font-semibold text-[var(--text-primary)]">
              {lang === "vi" ? "Chuyển Khoản Ngân Hàng Việt Nam (VietQR)" : "Vietnam Local Bank Transfer (VietQR)"}
            </div>
            <p className="mt-0.5 text-[var(--text-muted)]">
              {lang === "vi"
                ? "Quét mã VietQR động trực tiếp tới Techcombank (8386200920 — LA DUC ANH), tự động quy đổi VND & kích hoạt."
                : "Scan dynamic VietQR directly to Techcombank (8386200920 — LA DUC ANH) with instant VND conversion."}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
        <ShieldCheck size={14} className="text-[#089981]" />
        <span>7-day satisfaction guarantee. All calculator inputs remain 100% client-side and private on every tier.</span>
      </div>

      <CheckoutModal
        open={modalPlan !== null}
        planId={modalPlan ?? "pro"}
        cycle={cycle}
        onClose={() => setModalPlan(null)}
      />
    </div>
  );
}
