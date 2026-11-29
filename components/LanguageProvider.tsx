"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "vi";

const DICT = {
  en: {
    // Navbar
    nav_position: "Position Size",
    nav_compounding: "Compounding",
    nav_rr: "Risk/Reward",
    nav_journal: "Journal",
    nav_prop: "Prop Tracker",
    nav_guides: "Guides",
    nav_pricing: "Pricing",
    sign_in: "Sign In",
    register: "Register",
    profile_billing: "Profile & Payment Methods",
    manage_plan: "Manage Plan",
    sign_out: "Sign Out",

    // Position Size Calculator
    ps_title: "Position Size & Lot Calculator",
    ps_sub: "Size every trade to your exact risk. Results update instantly as you type — all calculations run in your browser.",
    acct_currency: "Account Currency",
    instrument: "Instrument",
    acct_balance: "Account Balance",
    risk_pct: "Risk Percentage",
    stop_loss: "Stop Loss (Pips)",
    position_size: "Position Size",
    standard_lots: "Standard Lots",
    mini_lots: "Mini Lots",
    micro_lots: "Micro Lots",
    risk_amount: "Risk Amount",
    pip_value: "Pip Value",
    log_to_journal: "Log Trade to Journal",
    saved_to_journal: "Saved to Trade Journal",
    open_journal: "Open Journal →",
    high_risk_warn: "High Risk: Prop firms typically limit risk to 1-2% per trade.",
    safe_risk_msg: "Risk within typical prop firm limits (≤ 2% per trade).",

    // Compounding
    comp_title: "Compounding Calculator",
    comp_sub: "Visualize how consistent gains compound over time — and how withdrawing profits affects your growth curve.",
    start_bal: "Starting Balance",
    gain_period: "Gain per Period",
    num_periods: "Number of Periods",
    period_type: "Period Type",
    reinvest_rate: "Reinvestment Rate",
    ending_bal: "Ending Balance",
    total_profit: "Total Net Profit",
    total_withdrawn: "Total Profit Withdrawn",
    total_roi: "Total ROI",

    // Risk/Reward
    rr_title: "Risk/Reward & Breakeven Winrate",
    rr_sub: "Enter your trade levels to see the R:R ratio and the minimum winrate needed to break even.",
    entry_price: "Entry Price",
    sl_price: "Stop Loss Price",
    tp_price: "Take Profit Price (Final TP)",
    trade_analysis: "Trade Analysis",
    breakeven_wr: "Breakeven Winrate",

    // Journal & Prop
    journal_title: "Trade Journal & Equity Curve",
    journal_sub: "Log trades directly from the Position Size Calculator, mark outcomes in one click, and measure your true win rate and expectancy.",
    prop_title: "Prop Firm Drawdown Tracker",
    prop_sub: "Monitor your live evaluation target, daily loss buffer, and static or trailing drawdown floor so you never breach a challenge by accident.",

    // Pricing
    pricing_title: "Plans & Pricing",
    pricing_sub: "All core calculators are 100% free without login. Upgrade for cloud journal sync, unlimited prop firm tracking, and Telegram risk alerts.",
    monthly: "Monthly",
    annual: "Annual",
    upgrade_to: "Upgrade to",
    use_free: "Use Free Calculators",
    active_plan: "Active Plan",
  },
  vi: {
    // Navbar
    nav_position: "Tính Lot",
    nav_compounding: "Lãi Kép",
    nav_rr: "R:R & Winrate",
    nav_journal: "Nhật Ký",
    nav_prop: "Quỹ Prop",
    nav_guides: "Kiến Thức",
    nav_pricing: "Bảng Giá",
    sign_in: "Đăng Nhập",
    register: "Đăng Ký",
    profile_billing: "Hồ Sơ & Thẻ Thanh Toán",
    manage_plan: "Quản Lý Gói",
    sign_out: "Đăng Xuất",

    // Position Size Calculator
    ps_title: "Công Cụ Tính Khối Lượng & Lot Size",
    ps_sub: "Tính chính xác khối lượng lệnh theo mức rủi ro của bạn. Cập nhật tức thì — 100% tính toán trên trình duyệt.",
    acct_currency: "Loại Tiền Tài Khoản",
    instrument: "Sản Phẩm Giao Dịch",
    acct_balance: "Số Dư Tài Khoản",
    risk_pct: "Phần Trăm Rủi Ro (%)",
    stop_loss: "Dừng Lỗ Stop Loss (Pips)",
    position_size: "Khối Lượng Đề Xuất",
    standard_lots: "Standard Lots (Lot Chuẩn)",
    mini_lots: "Mini Lots",
    micro_lots: "Micro Lots",
    risk_amount: "Số Tiền Rủi Ro",
    pip_value: "Giá Trị 1 Pip",
    log_to_journal: "Lưu Lệnh Vào Nhật Ký",
    saved_to_journal: "Đã lưu vào Nhật Ký Giao Dịch",
    open_journal: "Mở Nhật Ký →",
    high_risk_warn: "Rủi Ro Cao: Các quỹ Prop Firm thường giới hạn rủi ro 1–2% mỗi lệnh.",
    safe_risk_msg: "Mức rủi ro an toàn theo chuẩn Prop Firm (≤ 2% mỗi lệnh).",

    // Compounding
    comp_title: "Công Cụ Tính Lãi Kép (Compounding)",
    comp_sub: "Mô phỏng tăng trưởng tài khoản theo ngày/tuần/tháng và tác động của việc rút lãi định kỳ.",
    start_bal: "Vốn Ban Đầu",
    gain_period: "Lợi Nhuận Mỗi Kỳ (%)",
    num_periods: "Số Kỳ",
    period_type: "Đơn Vị Kỳ",
    reinvest_rate: "Tỷ Lệ Tái Đầu Tư",
    ending_bal: "Số Dư Cuối Kỳ",
    total_profit: "Tổng Lợi Nhuận Ròng",
    total_withdrawn: "Tổng Lãi Đã Rút",
    total_roi: "Tổng ROI",

    // Risk/Reward
    rr_title: "Tỷ Lệ Rủi Ro / Lợi Nhuận (R:R) & Winrate Hòa Vốn",
    rr_sub: "Nhập giá vào lệnh, dừng lỗ và chốt lời để tính tỷ lệ R:R cùng tỷ lệ thắng tối thiểu cần đạt.",
    entry_price: "Giá Vào Lệnh (Entry)",
    sl_price: "Giá Dừng Lỗ (Stop Loss)",
    tp_price: "Giá Chốt Lời (Take Profit)",
    trade_analysis: "Phân Tích Lệnh",
    breakeven_wr: "Winrate Hòa Vốn",

    // Journal & Prop
    journal_title: "Nhật Ký Giao Dịch & Đường Equity Curve",
    journal_sub: "Lưu lệnh 1 chạm từ công cụ tính Lot, cập nhật Thắng/Thua và đo lường Winrate cùng Profit Factor thực tế.",
    prop_title: "Theo Dõi Quỹ Prop Firm & Giới Hạn Drawdown",
    prop_sub: "Giám sát mục tiêu lợi nhuận, hạn mức lỗ ngày và ngưỡng Static/Trailing Drawdown để tránh cháy quỹ.",

    // Pricing
    pricing_title: "Gói Thành Viên & Bảng Giá",
    pricing_sub: "Mọi công cụ tính toán cơ bản đều miễn phí 100% không cần đăng nhập. Nâng cấp để đồng bộ Cloud, theo dõi đa quỹ & nhận cảnh báo Telegram.",
    monthly: "Theo Tháng",
    annual: "Theo Năm",
    upgrade_to: "Nâng Cấp Gói",
    use_free: "Dùng Công Cụ Miễn Phí",
    active_plan: "Gói Đang Dùng",
  },
} as const;

export type DictKey = keyof typeof DICT.en;

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: (k: DictKey) => string;
};

const LangContext = createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  t: (k) => DICT.en[k],
});

const LANG_KEY = "pipvault_lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem(LANG_KEY) as Lang | null;
    if (saved === "vi" || saved === "en") {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    localStorage.setItem(LANG_KEY, next);
    document.documentElement.lang = next;
  };

  const toggleLang = () => setLang(lang === "en" ? "vi" : "en");
  const t = (k: DictKey) => DICT[lang][k];

  return <LangContext.Provider value={{ lang, setLang, toggleLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
