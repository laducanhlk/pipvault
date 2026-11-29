import type { ComponentType } from "react";
import OnePercentRule from "./one-percent-risk-rule";
import GoldPips from "./xauusd-gold-pips-lot-size";
import PropFirmDrawdown from "./prop-firm-drawdown-limits";
import RiskRewardWinRate from "./risk-reward-vs-win-rate";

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
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
