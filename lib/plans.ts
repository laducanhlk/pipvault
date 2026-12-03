import type { BillingCycle, PlanTier } from "@/components/AuthProvider";

export const USD_TO_VND = 25400;
export const ANNUAL_DISCOUNT_PCT = 20;

export const BANK_DETAILS = {
  bankName: "Techcombank (Vietnam Technological and Commercial Joint Stock Bank)",
  bankCode: "TCB",
  accountNumber: "8386200920",
  accountHolder: "LA DUC ANH",
  accountHolderDisplay: "Lã Đức Anh",
  swiftCode: "VTCBVNVX",
  bankAddress: "No. 6 Quang Trung, Hoan Kiem District, Hanoi, Vietnam",
};

export type PlanSpec = {
  id: PlanTier;
  name: string;
  tagline: string;
  taglineVi: string;
  monthlyPrice: number;
  annualMonthlyPrice: number; // per-month equivalent when billed annually (20% off)
  annualTotal: number;
  highlight?: boolean;
  badge?: string;
  features: string[];
  featuresVi: string[];
};

export const PLANS: PlanSpec[] = [
  {
    id: "standard",
    name: "Standard",
    tagline: "100% free core risk calculators & guides — no login required.",
    taglineVi: "100% miễn phí các công cụ tính toán & tài liệu — không cần đăng nhập.",
    monthlyPrice: 0,
    annualMonthlyPrice: 0,
    annualTotal: 0,
    features: [
      "Position Size & Lot Calculator (FX, Gold, JPY, BTC, VND)",
      "Compounding Calculator with growth curve & table",
      "Risk/Reward & Breakeven Winrate tool",
      "Up to 5 Trade Journal logs & 1 Prop Firm tracker",
      "Full access to all Trading Guides",
      "Ad-supported free access",
    ],
    featuresVi: [
      "Tính Lot Size (Forex, Vàng, JPY, BTC, tài khoản VND)",
      "Tính Lãi Kép với biểu đồ & bảng chi tiết từng kỳ",
      "Công cụ R:R & Winrate hòa vốn",
      "Dùng thử tối đa 5 lệnh Nhật Ký & 1 quỹ Prop Firm",
      "Đọc miễn phí toàn bộ tài liệu quản lý vốn",
      "Hỗ trợ bởi quảng cáo (không cần đăng nhập)",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Ad-free terminal workflow with cloud journal sync & exports.",
    taglineVi: "Không quảng cáo, đồng bộ Nhật Ký Cloud không giới hạn & xuất CSV.",
    monthlyPrice: 14.99,
    annualMonthlyPrice: 11.99,
    annualTotal: 143.88,
    highlight: true,
    badge: "Most Popular",
    features: [
      "Everything in Standard",
      "100% Ad-Free luxury trading terminal",
      "Unlimited Cloud Trade Journal & Equity Curve Sync",
      "CSV / Excel Export for Journal & Compounding Schedules",
      "Multi-Target TP Split (TP1 / TP2 / TP3) weighted R:R",
      "Save & sync custom Risk Profiles",
    ],
    featuresVi: [
      "Toàn bộ tính năng gói Standard",
      "100% không quảng cáo trên toàn hệ thống",
      "Nhật Ký Giao Dịch & Equity Curve không giới hạn (đồng bộ Cloud)",
      "Xuất file CSV / Excel cho Nhật Ký & Bảng Lãi Kép",
      "Chia đa mục tiêu TP1 / TP2 / TP3 tính R:R trung bình",
      "Lưu & tải nhanh các Risk Profiles cá nhân",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Institutional prop-desk suite: multi-account tracker & live Telegram alerts.",
    taglineVi: "Bộ công cụ chuyên nghiệp cho trader thi đa quỹ & cảnh báo rủi ro Telegram.",
    monthlyPrice: 29,
    annualMonthlyPrice: 23.2,
    annualTotal: 278.4,
    badge: "Prop Desk",
    features: [
      "Everything in Pro",
      "Unlimited Multi-Prop-Firm Drawdown Tracker (FTMO, FundedNext...)",
      "Real-time Telegram Drawdown Risk Alerts (70%+ daily cap)",
      "Broker Spread & Commission Net-Risk Adjuster on lot sizing",
      "Losing-Streak Survival & Drawdown Stress Simulator",
      "Priority email support & early access to new tools",
    ],
    featuresVi: [
      "Toàn bộ tính năng gói Pro",
      "Theo dõi không giới hạn nhiều tài khoản quỹ Prop Firm song song",
      "Cảnh báo Drawdown tức thì qua Telegram Bot khi chạm 70% hạn mức ngày",
      "Cộng trực tiếp Spread sàn vào công thức tính Lot chuẩn xác",
      "Mô phỏng chuỗi thua liên tiếp & kiểm tra sức chịu đựng Drawdown",
      "Hỗ trợ ưu tiên & trải nghiệm sớm các tính năng mới",
    ],
  },
];

export const getPlan = (id: PlanTier) => PLANS.find((p) => p.id === id) ?? PLANS[0];

export const getCheckoutAmountUSD = (planId: PlanTier, cycle: BillingCycle) => {
  const plan = getPlan(planId);
  return cycle === "annual" ? plan.annualTotal : plan.monthlyPrice;
};

export const getCheckoutAmountVND = (usd: number) => Math.round((usd * USD_TO_VND) / 1000) * 1000;

export const getOrderReference = (planId: PlanTier, email?: string | null) => {
  const clean = (email || "YOUR-EMAIL").trim();
  return `PIPVAULT ${planId.toUpperCase()} ${clean}`;
};

export const getVietQrUrl = (amountVnd: number, addInfo: string) =>
  `https://img.vietqr.io/image/${BANK_DETAILS.bankCode}-${BANK_DETAILS.accountNumber}-compact2.png?amount=${amountVnd}&addInfo=${encodeURIComponent(
    addInfo,
  )}&accountName=${encodeURIComponent(BANK_DETAILS.accountHolder)}`;

/** Dedicated PayPal checkout URL: uses explicit PayPal plan URL if set, otherwise builds PayPal.me/<user>/<amount>USD. */
export const getPayPalCheckoutUrl = (planId: PlanTier, cycle: BillingCycle): string | null => {
  if (planId === "pro") {
    const direct =
      (cycle === "annual" ? process.env.NEXT_PUBLIC_PAYPAL_PRO_ANNUAL_URL : null) ||
      process.env.NEXT_PUBLIC_PAYPAL_PRO_URL;
    if (direct) return direct;
  }
  if (planId === "premium") {
    const direct =
      (cycle === "annual" ? process.env.NEXT_PUBLIC_PAYPAL_PREMIUM_ANNUAL_URL : null) ||
      process.env.NEXT_PUBLIC_PAYPAL_PREMIUM_URL;
    if (direct) return direct;
  }
  const me = (process.env.NEXT_PUBLIC_PAYPAL_ME_USERNAME || "laducanh2009").trim().replace(/^@/, "");
  if (me) {
    const usd = getCheckoutAmountUSD(planId, cycle);
    return `https://www.paypal.com/paypalme/${encodeURIComponent(me)}/${usd.toFixed(2)}USD`;
  }
  return null;
};

/** Hosted international checkout URLs (Dodo Payments, or Paddle) via .env.local. */
export const getInternationalCheckoutUrl = (planId: PlanTier, cycle: BillingCycle): string | null => {
  if (planId === "pro") {
    return (
      (cycle === "annual"
        ? process.env.NEXT_PUBLIC_CHECKOUT_PRO_ANNUAL_URL || process.env.NEXT_PUBLIC_LEMONSQUEEZY_PRO_ANNUAL_URL
        : null) ||
      process.env.NEXT_PUBLIC_CHECKOUT_PRO_URL ||
      process.env.NEXT_PUBLIC_LEMONSQUEEZY_PRO_URL ||
      null
    );
  }
  if (planId === "premium") {
    return (
      (cycle === "annual"
        ? process.env.NEXT_PUBLIC_CHECKOUT_PREMIUM_ANNUAL_URL || process.env.NEXT_PUBLIC_LEMONSQUEEZY_PREMIUM_ANNUAL_URL
        : null) ||
      process.env.NEXT_PUBLIC_CHECKOUT_PREMIUM_URL ||
      process.env.NEXT_PUBLIC_LEMONSQUEEZY_PREMIUM_URL ||
      null
    );
  }
  return null;
};
