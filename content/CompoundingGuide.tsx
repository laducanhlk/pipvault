"use client";

import Link from "next/link";
import { Callout, DataTable, Prose } from "@/components/Prose";
import { CompoundingVaultVisual } from "@/components/GuideVisuals";
import { useLang } from "@/components/LanguageProvider";
import type { FaqItem } from "@/components/Faq";

export default function CompoundingGuide() {
  const { lang } = useLang();

  if (lang === "vi") {
    return (
      <article className="mt-14 border-t border-[var(--border-subtle)] pt-10">
        <Prose>
          <h2 className="!mt-0">Toán Học Của Tăng Trưởng Lãi Kép (Geometric Growth)</h2>
          <p>
            Lãi kép nghĩa là lợi nhuận của kỳ sau được tính trên cả vốn gốc lẫn toàn bộ phần lợi nhuận bạn đã tái đầu tư
            từ các kỳ trước. Công cụ phía trên áp dụng công thức tăng trưởng cấp số nhân cho từng kỳ:
          </p>
          <Callout title="Công thức lãi kép">
            <p>
              <strong>Số dư cuối kỳ</strong> = Vốn ban đầu × (1 + r)<sup>n</sup>
            </p>
            <p className="mt-1 text-[var(--text-muted)]">
              trong đó r là tỷ suất lợi nhuận mỗi kỳ và n là số kỳ tái đầu tư.
            </p>
          </Callout>
          <p>
            Khi rút một phần lãi (Tỷ lệ tái đầu tư &lt; 100%), chỉ phần lợi nhuận giữ lại mới tiếp tục sinh lãi kép,
            còn phần rút ra được khóa an toàn ngoài thị trường.
          </p>

          <h2>Mục Tiêu Ngày / Tuần / Tháng Thực Tế</h2>
          <DataTable
            head={["Mục tiêu", "Số kỳ / năm", "Hệ số sau 1 năm", "Đánh giá"]}
            rows={[
              ["0.25% / ngày", "250", "1.87×", "Tham vọng nhưng có thể đạt"],
              ["1% / tuần", "52", "1.68×", "Tham vọng nhưng khả thi"],
              ["3% / tháng", "12", "1.43×", "Mạnh, bền vững cho trader kỷ luật"],
              ["5% / tháng", "12", "1.80×", "Rất xuất sắc"],
            ]}
          />

          <h2>Tại Sao Rút Một Phần Lợi Nhuận Giúp Giảm Rủi Ro Drawdown</h2>
          <p>
            Tái đầu tư 100% cho đường cong đẹp nhất trên giấy, nhưng toàn bộ lợi nhuận vẫn nằm phơi mình trước rủi ro
            thị trường. Khi hạ tỷ lệ tái đầu tư xuống 50%, một nửa lợi nhuận mỗi kỳ được cất vào &ldquo;két sắt&rdquo;
            an toàn — không một chuỗi thua nào sau đó có thể lấy lại được.
          </p>
          <CompoundingVaultVisual />
          <p>
            Thử kéo thanh Tỷ lệ tái đầu tư xuống 50% hoặc 70% phía trên để so sánh tổng tài sản giữa 2 kịch bản, và đọc
            thêm bài viết <Link href="/guides/one-percent-risk-rule">Quy Tắc Rủi Ro 1%</Link>.
          </p>
        </Prose>
      </article>
    );
  }

  return (
    <article className="mt-14 border-t border-[var(--border-subtle)] pt-10">
      <Prose>
        <h2 className="!mt-0">The Math of Geometric Growth</h2>
        <p>
          Compounding means each period&rsquo;s return is earned not only on your original deposit but also on all the
          profit you have reinvested so far. This produces <strong>geometric</strong> growth, where the balance
          multiplies, rather than <strong>arithmetic</strong> growth, where the same dollar amount is added each
          period. The calculator above applies the standard compound growth formula one period at a time:
        </p>
        <Callout title="Compound growth formula">
          <p>
            <strong>Ending Balance</strong> = Starting Balance × (1 + r)<sup>n</sup>
          </p>
          <p className="mt-1 text-[var(--text-muted)]">
            where r is the gain per period as a decimal and n is the number of periods.
          </p>
        </Callout>
        <p>
          With partial withdrawals, only the reinvested portion of each period&rsquo;s profit compounds, so the
          effective growth rate becomes r × reinvestment rate. A 2% monthly return with a 50% reinvestment rate grows
          the trading balance at 1% per month, while the other half is banked.
        </p>
        <h3>Why small differences become enormous</h3>
        <p>
          Because the exponent n multiplies the effect of r, small changes in the per-period return produce dramatic
          differences over long horizons. The table shows the growth multiple of a balance at a constant 1% gain per
          trading day.
        </p>
        <DataTable
          head={["Trading days", "Growth multiple", "$10,000 becomes"]}
          rows={[
            ["20 (≈1 month)", "1.22×", "$12,202"],
            ["60 (≈3 months)", "1.82×", "$18,167"],
            ["120 (≈6 months)", "3.30×", "$33,004"],
            ["250 (≈1 year)", "12.03×", "$120,322"],
          ]}
        />
        <p>
          These figures are mathematically correct, but they also show why projections built on high daily returns
          should be treated with scepticism. A twelve-fold annual return would place a trader far beyond the
          performance of almost every professional fund manager.
        </p>
        <h3>Volatility drag: losses compound too</h3>
        <p>
          Compounding works in both directions. A gain of 10% followed by a loss of 10% does not return you to break
          even: $10,000 × 1.10 × 0.90 = $9,900. The more volatile your returns, the further the real result falls
          below the smooth curve produced by an average return. This is known as <em>volatility drag</em>, and it is
          the reason the steady line in any compounding chart represents a best-case path, not a forecast.
        </p>

        <h2>Realistic Daily and Weekly Targets</h2>
        <p>
          A compounding calculator is most useful as a tool for testing whether a goal is plausible. The table below
          compares common targets after a full year of compounding, with no losing periods assumed.
        </p>
        <DataTable
          head={["Target", "Periods per year", "One-year multiple", "Assessment"]}
          rows={[
            ["0.25% per day", "250", "1.87×", "Ambitious but conceivable"],
            ["0.5% per day", "250", "3.48×", "Exceptional, rarely sustained"],
            ["1% per week", "52", "1.68×", "Ambitious but conceivable"],
            ["2% per week", "52", "2.80×", "Exceptional, rarely sustained"],
            ["3% per month", "12", "1.43×", "Strong, achievable for skilled traders"],
            ["5% per month", "12", "1.80×", "Very strong"],
          ]}
        />
        <p>
          Many prop firms set profit targets of roughly 8–10% over a multi-week evaluation, which implies an average of
          well under 1% per trading day. A practical way to set targets is to start from your risk per trade: if you
          risk 0.5% per trade and average a 1:2 risk-to-reward ratio with a 45% win rate, your expected return is about
          0.18% per trade (0.35R). Compounding that figure across your typical number of trades gives an evidence-based
          projection. You can check the expectancy of your own numbers with our{" "}
          <Link href="/risk-reward-calculator">risk/reward calculator</Link>.
        </p>

        <h2>Why Partial Profit Withdrawal Reduces Drawdown Risk</h2>
        <p>
          Reinvesting 100% of profits produces the steepest curve on paper, but it also means that every dollar you have
          earned remains exposed to the market. Setting the reinvestment rate below 100% moves part of each
          period&rsquo;s profit out of the trading account, where no future drawdown can touch it.
        </p>
        <h3>A worked comparison</h3>
        <p>
          Consider a $10,000 account earning 2% per month for 12 months, followed by a 20% drawdown.
        </p>
        <CompoundingVaultVisual />
        <DataTable
          head={["", "100% reinvested", "50% reinvested"]}
          rows={[
            ["Trading balance after 12 months", "$12,682.42", "$11,268.25"],
            ["Profit withdrawn (banked)", "$0.00", "$1,268.25"],
            ["Balance after 20% drawdown", "$10,145.94", "$9,014.60"],
            ["Total wealth after drawdown", "$10,145.94", "$10,282.85"],
          ]}
        />
        <p>
          Before the drawdown, the fully reinvested account looks better. After it, the trader who withdrew half of
          each month&rsquo;s profit is ahead, because the banked $1,268.25 was never at risk. The benefits go beyond
          this single example:
        </p>
        <ul>
          <li>
            <strong>Smaller position sizes:</strong> with percentage-based risk, a slower-growing balance keeps
            position sizes lower, so each loss in dollar terms is smaller.
          </li>
          <li>
            <strong>Locked-in results:</strong> withdrawn profit is realised and cannot be reversed by a later losing
            streak.
          </li>
          <li>
            <strong>Better psychology:</strong> regularly receiving income from trading reduces the pressure to chase
            returns, which is a common cause of oversized positions.
          </li>
          <li>
            <strong>Funded account alignment:</strong> prop firm payouts naturally behave like a reinvestment rate
            below 100%, because profit splits are paid out rather than added to your trading capital.
          </li>
        </ul>
        <p>
          Try setting the reinvestment slider to 50% or 70% above and compare the ending balance with the total
          withdrawn. The combined figure is often only modestly lower than full compounding, while the amount you have
          exposed to the market is significantly smaller. To understand how risk per trade drives these outcomes, read{" "}
          <Link href="/guides/one-percent-risk-rule">The 1% Risk Rule</Link>.
        </p>
      </Prose>
    </article>
  );
}

export const compoundingFaq: FaqItem[] = [
  {
    q: "How does the compounding calculator work?",
    a: "For each period, the calculator multiplies the starting balance by your gain percentage to find the profit, withdraws the share set by your reinvestment rate, and adds the remainder to the balance. The ending balance becomes the next period's starting balance.",
  },
  {
    q: "Is my financial data saved or shared?",
    a: "No. All calculations happen entirely in your browser. PipVault does not transmit, log or store the balances, percentages or results you enter on any server, and no account is required.",
  },
  {
    q: "What does the reinvestment rate mean?",
    a: "It is the percentage of each period's profit that stays in the trading account to compound. At 100% every dollar of profit is reinvested; at 60%, for example, 40% of each period's profit is counted as withdrawn and no longer grows or is exposed to risk.",
  },
  {
    q: "Is 1% per day a realistic trading goal?",
    a: "Compounded over a year, 1% per trading day would multiply an account roughly twelve-fold, a result very few traders or funds ever achieve consistently. Use the calculator to test assumptions, not as a forecast of expected returns.",
  },
  {
    q: "Does the calculator account for losing periods?",
    a: "No. It assumes the same gain every period to illustrate the mathematics of compounding. Real trading includes losing periods and volatility, which reduce the final result. You can model a lower average by entering a smaller gain percentage, or a negative value to simulate losses.",
  },
  {
    q: "What is the difference between net profit and ROI?",
    a: "Total net profit is the sum of all profit earned across every period, including amounts withdrawn. Total ROI expresses that profit as a percentage of your starting balance.",
  },
];

export const compoundingFaqVi: FaqItem[] = [
  {
    q: "Công cụ tính lãi kép hoạt động như thế nào?",
    a: "Ở mỗi kỳ, hệ thống nhân số dư đầu kỳ với % lợi nhuận để ra tiền lãi, trích phần rút theo Tỷ lệ tái đầu tư và cộng phần còn lại vào số dư để tiếp tục sinh lãi ở kỳ tiếp theo.",
  },
  {
    q: "Dữ liệu tài chính của tôi có bị lưu hay chia sẻ không?",
    a: "Không. Toàn bộ phép tính chạy hoàn toàn trong trình duyệt của bạn, không gửi dữ liệu lên máy chủ và không cần đăng ký tài khoản.",
  },
  {
    q: "Tỷ lệ tái đầu tư (Reinvestment Rate) nghĩa là gì?",
    a: "Là phần trăm lợi nhuận của mỗi kỳ được giữ lại trong tài khoản để tiếp tục sinh lãi kép. Ví dụ ở mức 60%, 40% lợi nhuận mỗi kỳ được rút ra ngoài an toàn.",
  },
  {
    q: "Mục tiêu 1% mỗi ngày có thực tế không?",
    a: "Nếu cộng dồn 250 ngày giao dịch/năm, 1%/ngày tương đương nhân 12 lần tài khoản — mức hiệu suất cực kỳ hiếm. Hãy dùng công cụ để kiểm thử giả định, không xem là cam kết lợi nhuận.",
  },
  {
    q: "Công cụ có tính đến các kỳ thua lỗ không?",
    a: "Công cụ giả định mức tăng trưởng đều để minh họa toán học lãi kép. Bạn có thể nhập số âm (VD -2%) để mô phỏng chuỗi lỗ hoặc hạ % trung bình xuống để thực tế hơn.",
  },
  {
    q: "Lợi nhuận ròng (Net Profit) và ROI khác nhau thế nào?",
    a: "Tổng lợi nhuận ròng là toàn bộ số tiền lãi kiếm được qua tất cả các kỳ (gồm cả phần đã rút). ROI là tỷ lệ % của tổng lợi nhuận đó so với vốn ban đầu.",
  },
];
