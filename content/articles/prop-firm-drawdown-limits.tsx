"use client";

import Link from "next/link";
import { Callout, DataTable } from "@/components/Prose";
import { PropDrawdownVisual } from "@/components/GuideVisuals";
import { useLang } from "@/components/LanguageProvider";

export default function PropFirmDrawdown() {
  const { lang } = useLang();

  if (lang === "vi") {
    return (
      <>
        <p>
          Các quỹ Prop Firm như FTMO hay FundedNext cấp vốn lớn cho trader vượt qua vòng đánh giá. Đa số trader trượt
          quỹ không phải vì thiếu thời gian đạt mục tiêu lợi nhuận, mà vì vi phạm <strong>luật giới hạn lỗ ngày (5%)</strong>{" "}
          hoặc <strong>lỗ tổng (10%)</strong>.
        </p>

        <h2>Hai Giới Hạn Cốt Lõi</h2>
        <DataTable
          head={["Quy mô quỹ", "Lỗ tối đa ngày (5%)", "Lỗ tổng tối đa (10%)"]}
          rows={[
            ["$10,000", "$500", "$1,000"],
            ["$50,000", "$2,500", "$5,000"],
            ["$100,000", "$5,000", "$10,000"],
            ["$200,000", "$10,000", "$20,000"],
          ]}
        />

        <h2>Static Drawdown vs. Trailing Drawdown</h2>
        <p>
          <strong>Static Drawdown:</strong> Ngưỡng cháy cố định theo số dư ban đầu (quỹ $100K luôn có sàn ở $90K — càng
          lãi càng rộng đệm an toàn). <strong>Trailing Drawdown:</strong> Ngưỡng cháy tự động dâng lên theo đỉnh equity
          mới, đòi hỏi kiểm soát khối lượng cực kỳ đều tay.
        </p>

        <h2>Xây Dựng Ngân Sách Rủi Ro (Risk Budget)</h2>
        <PropDrawdownVisual />
        <Callout title="Khung quản lý vốn thực chiến cho thi quỹ">
          <ul className="list-disc space-y-1 pl-5">
            <li>Giới hạn rủi ro 0.5%–1% mỗi lệnh (ở 0.5% bạn chịu được tới 10 lệnh thua trong 1 ngày).</li>
            <li>Đặt giới hạn dừng lỗ cá nhân bằng một nửa giới hạn của quỹ (ví dụ −2% đến −2.5%/ngày).</li>
            <li>Chạm giới hạn ngày là đóng máy nghỉ — tuyệt đối không gỡ lỗ.</li>
          </ul>
        </Callout>
        <p>
          Bạn có thể theo dõi trực tiếp tiến độ thi quỹ và nhận cảnh báo Drawdown trên trang{" "}
          <Link href="/prop-tracker">Prop Firm Drawdown Tracker</Link> của PipVault.
        </p>
      </>
    );
  }

  return (
    <>
      <p>
        Proprietary trading firms such as FTMO and many similar programmes offer traders access to larger accounts in
        exchange for passing an evaluation. Profit targets get most of the attention, but far more challenges are lost
        to drawdown rules than to missed targets. Understanding precisely how these limits work, and building a risk
        plan around them, is the single most effective way to improve your pass rate.
      </p>
      <p className="text-sm text-[#787B86]">
        <em>
          Note: PipVault is not affiliated with FTMO or any prop firm. Rules change and vary between firms and account
          types; always read the current terms of your specific programme.
        </em>
      </p>

      <h2>The Two Core Limits</h2>
      <p>Most evaluations enforce two separate loss rules, and breaching either one typically ends the account.</p>
      <h3>Maximum daily loss</h3>
      <p>
        A cap on how much you may lose within a single trading day, commonly set at around 5% of the initial account
        size. Many firms measure it from the balance or equity at the start of the day and include floating losses on
        open positions, so an open trade that is temporarily deep in loss can cause a breach even if it later recovers.
      </p>
      <h3>Maximum overall loss</h3>
      <p>
        A cap on total drawdown across the life of the account, commonly around 10% of the initial balance. Its
        reference point depends on the drawdown model the firm uses, described below.
      </p>
      <DataTable
        head={["Account size", "5% daily limit", "10% maximum limit"]}
        rows={[
          ["$10,000", "$500", "$1,000"],
          ["$50,000", "$2,500", "$5,000"],
          ["$100,000", "$5,000", "$10,000"],
          ["$200,000", "$10,000", "$20,000"],
        ]}
      />

      <h2>Static vs. Trailing Drawdown</h2>
      <p>
        <strong>Static drawdown</strong> sets the maximum loss level at a fixed amount below the initial balance. On a
        $100,000 account with a 10% static limit, the floor is $90,000 forever, no matter how much profit you make.
        Profits therefore widen your buffer.
      </p>
      <p>
        <strong>Trailing drawdown</strong> moves the floor upward as your balance (or equity) reaches new highs. If the
        same account grows to $104,000, a 10% trailing limit may now sit at $94,000. Profits do not widen your buffer;
        they move it. Some programmes stop trailing once the floor reaches the starting balance. Trailing models demand
        especially consistent sizing because a winning streak followed by a normal pullback can be enough to breach.
      </p>

      <h2>Building a Risk Budget</h2>
      <p>
        The safest approach is to work backwards from the limits rather than forwards from a favourite lot size. Start
        by asking how many consecutive losses you want to be able to absorb.
      </p>
      <PropDrawdownVisual />
      <DataTable
        head={["Risk per trade", "Losses to hit 5% daily", "Losses to hit 10% max"]}
        rows={[
          ["0.25%", "20", "40"],
          ["0.5%", "10", "20"],
          ["1%", "5", "10"],
          ["2%", "2.5", "5"],
        ]}
      />
      <p>
        These figures assume risk is calculated from the initial balance, which is how most prop firm limits are
        defined. At 2% per trade, just three losing trades in a single session would breach a 5% daily limit, which is
        why many funded traders work at 0.5% to 1%.
      </p>
      <Callout title="A practical framework">
        <ul className="list-disc space-y-1 pl-5">
          <li>Risk 0.5%–1% per trade.</li>
          <li>Set a personal daily stop at about half of the firm&rsquo;s daily limit (for example, 2–2.5%).</li>
          <li>After hitting your personal stop, stop trading for the day — no exceptions.</li>
          <li>Treat correlated positions as a single trade for risk purposes.</li>
        </ul>
      </Callout>

      <h2>Hidden Ways Traders Breach Limits</h2>
      <ul>
        <li>
          <strong>Floating losses:</strong> holding several open trades at once can push equity below the daily limit
          even if every stop is within plan. Add up the total open risk, not just each trade individually.
        </li>
        <li>
          <strong>Slippage and gaps:</strong> news releases and weekend gaps can fill stops at worse prices. Keep a
          buffer between your planned worst case and the actual limit.
        </li>
        <li>
          <strong>Commissions and swaps:</strong> these are usually counted towards drawdown and can add up over many
          trades.
        </li>
        <li>
          <strong>Sizing errors on gold and indices:</strong> confusing points with pips can multiply risk tenfold. See
          our <Link href="/guides/xauusd-gold-pips-lot-size">gold pip guide</Link> for details.
        </li>
        <li>
          <strong>Revenge trading:</strong> increasing size after a loss to recover quickly is the most common path from
          a manageable drawdown to a failed account.
        </li>
      </ul>

      <h2>Balancing Drawdown Against the Profit Target</h2>
      <p>
        A typical first-phase target of around 10% can feel distant at 0.5% risk per trade, but the arithmetic is
        reassuring. With an average reward-to-risk ratio of 2:1 and a 45% win rate, each trade has an expectancy of
        0.35R. At 0.5% risk, that is roughly 0.18% per trade, so about 57 trades would be expected to reach 10%. Many
        evaluations no longer impose a strict time limit, so patience is often cheaper than risk. You can test how
        different ratios and win rates affect your edge using the{" "}
        <Link href="/risk-reward-calculator">risk/reward calculator</Link>.
      </p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Know whether your firm uses static or trailing drawdown, and whether floating losses count.</li>
        <li>Size every trade from your stop distance with a fixed small percentage.</li>
        <li>Use a personal daily stop well inside the official limit.</li>
        <li>Prioritise survival: a passed challenge at a slower pace beats a fast breach.</li>
      </ul>
      <p>
        Use the <Link href="/">position size calculator</Link> with the &ldquo;$10,000 Prop Firm – 0.5% Risk&rdquo;
        preset to see these principles applied to a real trade.
      </p>
    </>
  );
}
