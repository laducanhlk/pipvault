import type { ComponentType } from "react";
import OnePercentRule from "./one-percent-risk-rule";
import GoldPips from "./xauusd-gold-pips-lot-size";
import PropFirmDrawdown from "./prop-firm-drawdown-limits";
import RiskRewardWinRate from "./risk-reward-vs-win-rate";
import ForexTradingSessions from "./forex-trading-sessions-volatility";
import ForexCompoundingStrategy from "./forex-compounding-strategy";
import TradingJournalGuide from "./trading-journal-analytics-guide";
import SpreadSlippageHiddenCosts from "./spread-slippage-hidden-costs";
import TradingPsychologyRevenge from "./trading-psychology-revenge-trading";

export type Article = {
  slug: string;
  title: string;
  titleVi: string;
  metaTitle: string;
  description: string;
  descriptionVi: string;
  category: string;
  categoryVi: string;
  published: string;
  readingMinutes: number;
  tool: { href: string; label: string; labelVi: string };
  Body: ComponentType;
};

export const ARTICLES: Article[] = [
  {
    slug: "one-percent-risk-rule",
    title: "The 1% Risk Rule: Mathematical Proof of Survival in Forex & Gold",
    titleVi: "Quy Tắc Rủi Ro 1%: Chứng Minh Toán Học Về Khả Năng Sống Sót Trong Forex & Vàng",
    metaTitle: "The 1% Risk Rule: The Math of Surviving in Forex & Gold",
    description:
      "Why risking 1% per trade keeps forex and gold traders solvent: losing-streak probabilities, drawdown recovery math and how many losses each risk level can survive.",
    descriptionVi:
      "Tại sao giới hạn rủi ro 1% mỗi lệnh giúp trader sống sót qua chuỗi thua dài: xác suất chuỗi thua, toán học phục hồi drawdown và sức chịu đựng theo từng mức rủi ro.",
    category: "Risk Management",
    categoryVi: "Quản Lý Vốn",
    published: "2026-11-29",
    readingMinutes: 5,
    tool: { href: "/", label: "Position Size Calculator", labelVi: "Công Cụ Tính Lot Size" },
    Body: OnePercentRule,
  },
  {
    slug: "xauusd-gold-pips-lot-size",
    title: "How to Calculate Gold (XAUUSD) Pips and Lot Sizes Accurately",
    titleVi: "Cách Tính Pip và Lot Size Cho Vàng (XAU/USD) Chính Xác Tuyệt Đối",
    metaTitle: "How to Calculate Gold (XAUUSD) Pips & Lot Size Accurately",
    description:
      "A clear guide to gold pips, points and contract sizes. Learn the XAUUSD pip value per lot and calculate the correct lot size with step-by-step worked examples.",
    descriptionVi:
      "Hướng dẫn rõ ràng về pip, point và quy chuẩn hợp đồng 100 oz của Vàng. Nắm chắc giá trị pip XAU/USD và ví dụ tính lot từng bước tránh sai lệch 10 lần.",
    category: "Instruments",
    categoryVi: "Sản Phẩm",
    published: "2026-11-29",
    readingMinutes: 5,
    tool: { href: "/", label: "Position Size Calculator", labelVi: "Công Cụ Tính Lot Size" },
    Body: GoldPips,
  },
  {
    slug: "prop-firm-drawdown-limits",
    title: "Managing Drawdown Limits for FTMO and Prop Firm Evaluations",
    titleVi: "Quản Lý Giới Hạn Drawdown Khi Thi Quỹ FTMO & Các Quỹ Prop Firm",
    metaTitle: "Managing Daily & Max Drawdown Limits in Prop Firm Challenges",
    description:
      "How daily loss and maximum drawdown rules work in FTMO-style prop firm evaluations, static vs trailing drawdown, and a practical risk budget to avoid breaching them.",
    descriptionVi:
      "Hiểu rõ luật lỗ ngày 5% và lỗ tổng 10%, sự khác biệt giữa Static và Trailing Drawdown, cùng ngân sách rủi ro thực tế giúp bạn vượt qua vòng thi quỹ.",
    category: "Prop Firms",
    categoryVi: "Quỹ Prop Firm",
    published: "2026-11-29",
    readingMinutes: 5,
    tool: { href: "/prop-tracker", label: "Prop Firm Tracker", labelVi: "Theo Dõi Quỹ Prop Firm" },
    Body: PropFirmDrawdown,
  },
  {
    slug: "risk-reward-vs-win-rate",
    title: "Risk-to-Reward Ratio vs. Win Rate: Finding Your Trading Edge",
    titleVi: "Tỷ Lệ R:R và Win Rate: Tìm Kiếm Lợi Thế Giao Dịch (Trading Edge)",
    metaTitle: "Risk-to-Reward Ratio vs Win Rate: How to Find Your Trading Edge",
    description:
      "Understand how risk-to-reward ratio and win rate combine into expectancy. Breakeven win rate tables, worked examples and how trading costs change your edge.",
    descriptionVi:
      "Hiểu cách R:R và tỷ lệ thắng kết hợp tạo thành Kỳ vọng (Expectancy). Bảng winrate hòa vốn, ví dụ thực tế và tác động của phí spread/commission.",
    category: "Strategy",
    categoryVi: "Chiến Lược",
    published: "2026-11-29",
    readingMinutes: 5,
    tool: { href: "/risk-reward-calculator", label: "Risk/Reward Calculator", labelVi: "Công Cụ Tính R:R" },
    Body: RiskRewardWinRate,
  },
  {
    slug: "forex-trading-sessions-volatility",
    title: "Forex & Gold Trading Sessions: London–NY Overlap & Best Times to Trade",
    titleVi: "Các Phiên Giao Dịch Forex & Vàng: Giờ Giao Thoa London – New York (Giờ VN)",
    metaTitle: "Forex & Gold Trading Sessions Guide: Best Times & Volatility",
    description:
      "Complete guide to Sydney, Tokyo, London, and New York trading sessions, pip volatility ranges for EUR/USD & XAU/USD, and the three high-risk windows to avoid.",
    descriptionVi:
      "Bảng quy đổi 4 phiên giao dịch theo giờ Việt Nam (GMT+7), khung giờ vàng giao thoa London – New York cho XAU/USD và 3 khung giờ dễ giãn spread cần tránh.",
    category: "Market Structure",
    categoryVi: "Phiên Giao Dịch",
    published: "2026-11-30",
    readingMinutes: 6,
    tool: { href: "/", label: "Position Size Calculator", labelVi: "Công Cụ Tính Lot Size" },
    Body: ForexTradingSessions,
  },
  {
    slug: "forex-compounding-strategy",
    title: "Forex Compounding Strategy: Realistic Monthly Targets vs. Over-Leveraging",
    titleVi: "Chiến Lược Lãi Kép Trong Trading: Mục Tiêu 5–8%/Tháng vs. Bẫy Đòn Bẩy",
    metaTitle: "Forex Compounding Strategy: Realistic Growth & Risk Scaling",
    description:
      "How dynamic risk compounding scales a small trading account safely over 12–24 months without over-leveraging, plus three mistakes that break compounding plans.",
    descriptionVi:
      "Cách dùng lãi kép động với rủi ro 1%/lệnh để tăng trưởng tài khoản bền vững trong 12–24 tháng, bảng mô phỏng 3%–8%/tháng và 3 sai lầm cần tránh.",
    category: "Capital Growth",
    categoryVi: "Tăng Trưởng Vốn",
    published: "2026-11-30",
    readingMinutes: 5,
    tool: { href: "/compounding-calculator", label: "Compounding Calculator", labelVi: "Công Cụ Lãi Kép" },
    Body: ForexCompoundingStrategy,
  },
  {
    slug: "trading-journal-analytics-guide",
    title: "How to Build a Trading Journal That Actually Fixes Losing Habits",
    titleVi: "Cách Ghi Nhật Ký Giao Dịch (Trading Journal) Để Sửa Lỗi & Tăng Winrate",
    metaTitle: "How to Build a Trading Journal That Improves Your Win Rate",
    description:
      "The 7 essential fields every trade journal needs, why R-multiples beat dollar P&L, and a 15-minute weekend review loop to eliminate rule-breaking trades.",
    descriptionVi:
      "7 trường dữ liệu cốt lõi trong nhật ký giao dịch, cách đo hiệu suất bằng bội số R (R-Multiple) và quy trình review cuối tuần 15 phút giúp cắt lỗ hổng tâm lý.",
    category: "Performance",
    categoryVi: "Hiệu Suất",
    published: "2026-11-30",
    readingMinutes: 5,
    tool: { href: "/journal", label: "Trade Journal", labelVi: "Nhật Ký Giao Dịch" },
    Body: TradingJournalGuide,
  },
  {
    slug: "spread-slippage-hidden-costs",
    title: "Spread, Commission & Slippage: The Hidden Costs Destroying Scalpers",
    titleVi: "Spread, Commission & Trượt Giá (Slippage): Chi Phí Ngầm Của Scalping",
    metaTitle: "Spread, Commission & Slippage: How Trading Costs Change Your R:R",
    description:
      "Exact math showing how 1.5 pips of spread and commission alters your real risk-to-reward ratio and breakeven win rate across 5-pip scalps vs. 50-pip swings.",
    descriptionVi:
      "Phân tích toán học cách 1.5 pips phí giao dịch làm tụt R:R thực tế và đẩy winrate hòa vốn lên +10% ở lệnh scalping, cùng cách bù spread khi tính lot.",
    category: "Execution",
    categoryVi: "Khớp Lệnh",
    published: "2026-11-30",
    readingMinutes: 5,
    tool: { href: "/", label: "Position Size Calculator", labelVi: "Công Cụ Tính Lot Size" },
    Body: SpreadSlippageHiddenCosts,
  },
  {
    slug: "trading-psychology-revenge-trading",
    title: "Trading Psychology & Tilt Control: Stopping Revenge Trading After a Loss",
    titleVi: "Tâm Lý Giao Dịch & Kiểm Soát Tilt: Chặn Đứng Revenge Trading Sau Lệnh Thua",
    metaTitle: "Trading Psychology: How to Stop Revenge Trading & Control Tilt",
    description:
      "Why most blown accounts happen within 60 minutes of a normal stop-out, plus three institutional circuit breakers and a 10-second pre-trade checklist.",
    descriptionVi:
      "Giải mã vòng xoáy trả thù thị trường sau lệnh thua, bộ 3 cầu dao tự ngắt (Circuit Breakers) bảo vệ tài khoản và checklist 10 giây trước khi bấm nút vào lệnh.",
    category: "Psychology",
    categoryVi: "Tâm Lý",
    published: "2026-11-30",
    readingMinutes: 6,
    tool: { href: "/prop-tracker", label: "Prop Firm Tracker", labelVi: "Theo Dõi Quỹ Prop Firm" },
    Body: TradingPsychologyRevenge,
  },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
