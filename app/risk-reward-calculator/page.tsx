import type { Metadata } from "next";
import Link from "next/link";
import RiskRewardCalculator from "@/components/RiskRewardCalculator";
import AdSlot from "@/components/AdSlot";
import BilingualBlock from "@/components/BilingualBlock";
import { Callout, DataTable, Prose } from "@/components/Prose";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Risk/Reward Ratio & Breakeven Winrate Calculator",
  description:
    "Calculate your trade risk-to-reward ratio and the exact breakeven winrate required from entry, stop loss and take profit prices. Instant, free and private.",
  alternates: { canonical: "/risk-reward-calculator" },
};

export default function Page() {
  return (
    <>
      <PageHeader
        title="Risk/Reward & Breakeven Winrate"
        titleVi="Tỷ Lệ R:R & Winrate Hòa Vốn"
        subtitle="Enter your trade levels to see the R:R ratio and the minimum winrate needed to break even."
        subtitleVi="Nhập giá vào lệnh, dừng lỗ và chốt lời để tính tỷ lệ R:R cùng tỷ lệ thắng tối thiểu cần đạt."
      />
      <RiskRewardCalculator />
      <AdSlot slot="1000000003" />

      <article className="mx-auto mt-14 max-w-3xl border-t border-[var(--border-subtle)] pt-10">
        <Prose>
          <BilingualBlock
            vi={
              <>
                <h2 className="!mt-0">Cách Tỷ Lệ R:R và Win Rate Hòa Vốn Hoạt Động</h2>
                <p>
                  Trước khi vào lệnh, biết rõ tỷ lệ giữa mức lỗ chấp nhận (Risk) và mục tiêu lợi nhuận (Reward) giúp bạn
                  xác định cần thắng tối thiểu bao nhiêu phần trăm lệnh để hòa vốn.
                </p>
                <Callout title="Công thức cốt lõi">
                  <p>
                    <strong>Tỷ lệ R:R</strong> = |Chốt lời − Giá vào| ÷ |Giá vào − Dừng lỗ|
                  </p>
                  <p className="mt-1">
                    <strong>Win Rate hòa vốn</strong> = 1 ÷ (1 + R:R)
                  </p>
                </Callout>
                <DataTable
                  head={["Tỷ lệ R:R", "Win Rate hòa vốn", "Kết quả tại 50% Win Rate (10 lệnh)"]}
                  rows={[
                    ["1 : 1", "50.0%", "0.0R (Hòa vốn)"],
                    ["1 : 1.5", "40.0%", "+2.5R"],
                    ["1 : 2", "33.3%", "+5.0R"],
                    ["1 : 3", "25.0%", "+10.0R"],
                  ]}
                />
                <p>
                  Đọc thêm bài chuyên sâu{" "}
                  <Link href="/guides/risk-reward-vs-win-rate">Tỷ Lệ R:R và Win Rate</Link> hoặc tính khối lượng chuẩn
                  tại <Link href="/">Công Cụ Tính Lot Size</Link>.
                </p>
              </>
            }
            en={
              <>
                <h2 className="!mt-0">How Risk-to-Reward and Breakeven Win Rate Work</h2>
          <p>
            Before entering any position, knowing the ratio between what you stand to lose and what you aim to gain
            tells you how often a setup needs to succeed just to stay flat. The calculator above derives both figures
            directly from your entry, stop loss and take profit levels.
          </p>
          <Callout title="Core formulas">
            <p>
              <strong>Risk : Reward (R:R)</strong> = |Take Profit − Entry| ÷ |Entry − Stop Loss|
            </p>
            <p className="mt-1">
              <strong>Breakeven Win Rate</strong> = 1 ÷ (1 + R:R)
            </p>
          </Callout>
          <p>
            A higher reward-to-risk ratio lowers the win rate required to break even, giving your strategy more room to
            absorb losing trades. Remember that spreads, commissions and slippage slightly increase your true breakeven
            threshold, especially on tight stop losses.
          </p>
          <DataTable
            head={["Risk : Reward", "Breakeven Win Rate", "Net Result at 50% Win Rate (per 10 trades)"]}
            rows={[
              ["1 : 1", "50.0%", "0.0R (Breakeven)"],
              ["1 : 1.5", "40.0%", "+2.5R"],
              ["1 : 2", "33.3%", "+5.0R"],
              ["1 : 3", "25.0%", "+10.0R"],
            ]}
          />
          <p>
            To explore how expectancy combines win rate and R:R into a measurable edge, read our full guide on{" "}
            <Link href="/guides/risk-reward-vs-win-rate">Risk-to-Reward Ratio vs. Win Rate</Link>, or size your next
            trade with the <Link href="/">Position Size Calculator</Link>.
          </p>
              </>
            }
          />
        </Prose>
      </article>
    </>
  );
}
