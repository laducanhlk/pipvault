import type { Metadata } from "next";
import TradeJournalView from "@/components/TradeJournalView";
import AdSlot from "@/components/AdSlot";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Trade Journal & Real-Time Equity Curve Tracker",
  description:
    "Log forex, gold (XAUUSD) and crypto trades in one click from the Position Size Calculator. Track win rate, profit factor, R-multiple expectancy, and equity curve.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <>
      <PageHeader
        title="Trade Journal & Equity Curve"
        titleVi="Nhật Ký Giao Dịch & Đường Equity Curve"
        subtitle="Log trades directly from the Position Size Calculator, mark outcomes in one click, and measure your true win rate and expectancy."
        subtitleVi="Lưu lệnh trực tiếp từ công cụ tính Lot, cập nhật kết quả 1 chạm và đo lường Winrate, Profit Factor thực tế."
      />
      <TradeJournalView />
      <AdSlot slot="1000000004" />
    </>
  );
}
