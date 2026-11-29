"use client";

import Link from "next/link";
import { Callout, DataTable } from "@/components/Prose";
import { ExpectancyMatrixVisual } from "@/components/GuideVisuals";
import { useLang } from "@/components/LanguageProvider";

export default function RiskRewardWinRate() {
  const { lang } = useLang();

  if (lang === "vi") {
    return (
      <>
        <p>
          Trader thường tranh luận xem Win Rate cao hay tỷ lệ R:R lớn quan trọng hơn. Sự thật là cả hai đều vô nghĩa nếu
          đứng riêng lẻ: một hệ thống thắng 80% vẫn có thể lỗ nặng, còn hệ thống thắng chỉ 35% vẫn có thể kiếm tiền đều
          đặn. Thứ quyết định lợi nhuận là <strong>Kỳ vọng toán học (Expectancy)</strong> kết hợp cả hai chỉ số.
        </p>

        <h2>Công Thức Win Rate Hòa Vốn</h2>
        <Callout title="Công thức Breakeven Win Rate">
          Win Rate Hòa Vốn = 1 ÷ (1 + R:R)
        </Callout>
        <ExpectancyMatrixVisual />
        <DataTable
          head={["Tỷ lệ R:R", "Win Rate hòa vốn"]}
          rows={[
            ["1 : 1", "50.0%"],
            ["1 : 1.5", "40.0%"],
            ["1 : 2", "33.3%"],
            ["1 : 3", "25.0%"],
            ["1 : 4", "20.0%"],
          ]}
        />

        <h2>Kỳ Vọng (Expectancy) — Thước Đo Lợi Thế Thật Sự</h2>
        <Callout title="Công thức Expectancy">
          Expectancy (R) = (Win Rate × R:R) − (1 − Win Rate) × 1
        </Callout>
        <p>
          Ví dụ: Win Rate 45% với R:R 1:2 cho Expectancy = (0.45 × 2) − 0.55 = <strong>+0.35R mỗi lệnh</strong>. Nếu
          bạn rủi ro 1%/lệnh, trung bình mỗi 100 lệnh hệ thống kỳ vọng mang lại +35% trước phí. Hãy kiểm tra ngay tỷ lệ
          lệnh của bạn bằng <Link href="/risk-reward-calculator">Công cụ tính R:R &amp; Winrate</Link> và ghi chép kết
          quả thật tại <Link href="/journal">Nhật Ký Giao Dịch</Link>.
        </p>
      </>
    );
  }

  return (
    <>
      <p>
        Traders often argue about which matters more: a high win rate or a large risk-to-reward ratio. The honest answer
        is that neither means anything on its own. A strategy that wins 80% of the time can lose money, and one that
        wins only 30% of the time can be highly profitable. What determines profitability is how the two numbers
        combine. This article explains that relationship and shows how to evaluate your own trading edge.
      </p>

      <h2>Defining the Two Metrics</h2>
      <p>
        <strong>Risk-to-reward ratio (R:R)</strong> compares the potential profit on a trade with the potential loss. If
        your stop loss is 20 pips away and your take profit is 40 pips away, the ratio is 1:2, meaning you aim to make
        two units of reward for every unit of risk. Traders often call one unit of risk &ldquo;1R&rdquo;.
      </p>
      <p>
        <strong>Win rate</strong> is the percentage of trades that reach their profit target rather than their stop. It
        can only be measured reliably over a meaningful sample, ideally at least 50–100 trades executed under the same
        rules.
      </p>

      <h2>The Breakeven Win Rate</h2>
      <p>
        For any fixed R:R, there is a minimum win rate below which the strategy loses money over time. Ignoring costs,
        it is calculated as:
      </p>
      <Callout title="Breakeven win rate formula">
        Breakeven Win Rate = 1 ÷ (1 + R:R)
      </Callout>
      <ExpectancyMatrixVisual />
      <DataTable
        head={["Reward-to-risk", "Breakeven win rate"]}
        rows={[
          ["0.5 : 1", "66.7%"],
          ["1 : 1", "50.0%"],
          ["1.5 : 1", "40.0%"],
          ["2 : 1", "33.3%"],
          ["2.5 : 1", "28.6%"],
          ["3 : 1", "25.0%"],
          ["4 : 1", "20.0%"],
        ]}
      />
      <p>
        The <Link href="/risk-reward-calculator">risk/reward calculator</Link> performs this calculation automatically
        from your entry, stop loss and take profit prices.
      </p>

      <h2>Expectancy: The Number That Defines an Edge</h2>
      <p>
        Expectancy measures the average result per trade, expressed in R. It combines win rate (W) and reward ratio (R)
        into a single figure:
      </p>
      <Callout title="Expectancy formula">
        Expectancy (R) = (W × R) − (1 − W) × 1
      </Callout>
      <p>A positive expectancy means the strategy is expected to make money over many trades. Some examples:</p>
      <DataTable
        head={["Win rate", "Reward ratio", "Expectancy per trade", "Verdict"]}
        rows={[
          ["60%", "1 : 1", "+0.20R", "Positive edge"],
          ["45%", "2 : 1", "+0.35R", "Positive edge"],
          ["35%", "3 : 1", "+0.40R", "Positive edge"],
          ["70%", "0.5 : 1", "+0.05R", "Marginal"],
          ["55%", "0.7 : 1", "−0.07R", "Losing"],
          ["35%", "1.5 : 1", "−0.13R", "Losing"],
        ]}
      />
      <p>
        Notice that the strategy winning only 35% of the time with a 3:1 ratio has a better expectancy than the one
        winning 60% at 1:1. Meanwhile, a 55% win rate looks respectable but loses money when winners are smaller than
        losers.
      </p>

      <h2>The Trade-Off Is Real</h2>
      <p>
        It might seem logical to simply set distant profit targets and enjoy a high R:R. In practice, the further away
        your target, the less often price reaches it, so win rate falls as R:R rises. Every strategy sits somewhere on
        this curve, and the goal is to find the combination where expectancy is highest for your particular approach:
      </p>
      <ul>
        <li>
          <strong>Scalping and mean-reversion</strong> strategies tend to have higher win rates and lower ratios, often
          around 1:1 or below.
        </li>
        <li>
          <strong>Trend-following and breakout</strong> strategies tend to have lower win rates, sometimes 30–40%, but
          capture large moves at 1:2 to 1:4 or more.
        </li>
      </ul>
      <p>
        Neither style is superior. What matters is that your measured win rate stays comfortably above the breakeven
        win rate for your typical ratio.
      </p>

      <h2>How Trading Costs Shift the Numbers</h2>
      <p>
        Spreads and commissions reduce every winner and enlarge every loser, which raises the breakeven win rate. The
        effect is largest on short stops. Consider a 1:2 EUR/USD trade where total costs equal 1 pip:
      </p>
      <DataTable
        head={["Stop / Target", "Effective R:R after costs", "Breakeven win rate"]}
        rows={[
          ["No costs", "2.00 : 1", "33.3%"],
          ["10 / 20 pips", "1.73 : 1", "36.7%"],
          ["50 / 100 pips", "1.94 : 1", "34.0%"],
        ]}
      />
      <p>
        On the 10-pip stop, costs push the required win rate up by more than three percentage points. Always evaluate
        your ratios on a net-of-costs basis.
      </p>

      <h2>Turning Expectancy into Account Growth</h2>
      <p>
        Expectancy in R becomes a percentage return once you choose your risk per trade. At 1% risk, an expectancy of
        +0.35R equals an average of roughly +0.35% per trade. Over 100 trades, that is a meaningful result, but only if
        position sizing keeps you solvent through the inevitable losing streaks. Combine this article with{" "}
        <Link href="/guides/one-percent-risk-rule">The 1% Risk Rule</Link> and the{" "}
        <Link href="/compounding-calculator">compounding calculator</Link> to see how a modest edge compounds over time.
      </p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Win rate and R:R are meaningless in isolation; expectancy combines them.</li>
        <li>Breakeven win rate = 1 ÷ (1 + R:R).</li>
        <li>Higher ratios usually mean lower win rates — find the balance that suits your strategy.</li>
        <li>Include spreads and commissions, especially on tight stops.</li>
        <li>Track at least 50–100 trades before drawing conclusions about your edge.</li>
      </ul>
    </>
  );
}
