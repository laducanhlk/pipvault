"use client";

import Link from "next/link";
import { Callout, DataTable } from "@/components/Prose";
import { DrawdownAsymmetryVisual } from "@/components/GuideVisuals";
import { useLang } from "@/components/LanguageProvider";

export default function OnePercentRule() {
  const { lang } = useLang();

  if (lang === "vi") {
    return (
      <>
        <p>
          Nếu hỏi các trader kỳ cựu một nguyên tắc sống còn duy nhất, rất nhiều người sẽ trả lời giống nhau: đừng bao
          giờ rủi ro quá 1% tài khoản cho một lệnh giao dịch. Nghe có vẻ như kinh nghiệm truyền miệng, nhưng quy tắc này
          đứng vững hoàn toàn dựa trên xác suất và toán học.
        </p>

        <h2>Quy Tắc 1% Thực Sự Nghĩa Là Gì?</h2>
        <p>
          Quy tắc này quy định mức lỗ tối đa khi chạm Stop Loss của bất kỳ lệnh nào không vượt quá 1% số dư hiện tại.
          Trên tài khoản $10,000, khoảng cách Stop Loss nhân với khối lượng vào lệnh không được lớn hơn $100.
        </p>
        <Callout title="Áp dụng thực tế">
          Số tiền rủi ro = Số dư × 1%. Số Lot = Số tiền rủi ro ÷ (Stop Loss theo pip × Giá trị 1 pip / lot). Dùng{" "}
          <Link href="/" className="font-medium text-[var(--accent-gold)] hover:underline">
            công cụ tính Lot Size
          </Link>{" "}
          để tính chính xác tức thì.
        </Callout>

        <h2>Chứng Minh 1: Chuỗi Thua Liên Tiếp Là Tất Yếu</h2>
        <p>
          Mọi chiến lược đều sẽ trải qua chuỗi thua liên tiếp dài hơn trực giác của bạn. Với winrate 50%, xác suất gặp
          ít nhất 6 lệnh thua liên tiếp trong 100 lệnh là 54.6%; với winrate 40%, xác suất gặp 10 lệnh thua liên tiếp
          trong 200 lệnh lên đến 38%.
        </p>
        <DataTable
          head={["Win rate", "Số lệnh", "Độ dài chuỗi thua", "Xác suất xảy ra"]}
          rows={[
            ["50%", "100", "6+ lệnh thua", "54.6%"],
            ["50%", "500", "8+ lệnh thua", "62.5%"],
            ["40%", "100", "8+ lệnh thua", "49.0%"],
            ["40%", "200", "10+ lệnh thua", "38.0%"],
          ]}
        />

        <h2>Chứng Minh 2: Drawdown Là Bất Đối Xứng</h2>
        <p>
          Khi mất 25% vốn, bạn phải lãi +33.3% để về bờ. Khi mất 50%, bạn phải nhân đôi (+100%) phần còn lại.
        </p>
        <DrawdownAsymmetryVisual />

        <h2>Chứng Minh 3: Mỗi Mức Rủi Ro Chịu Được Bao Nhiêu Lệnh Thua?</h2>
        <DataTable
          head={["Rủi ro / lệnh", "Số lệnh chạm −5%", "Số lệnh chạm −10%", "Sau 20 lệnh thua"]}
          rows={[
            ["0.5%", "11", "22", "−9.5%"],
            ["1%", "6", "11", "−18.2%"],
            ["2%", "3", "6", "−33.2%"],
            ["5%", "1", "3", "−64.2%"],
          ]}
        />
        <p>
          Ở mức 1%, cần tới 11 lệnh thua liên tiếp mới mất 10% tài khoản. Ở mức 5%, chuỗi 20 lệnh thua sẽ thổi bay gần
          2/3 vốn. Với Vàng (XAU/USD) biến động mạnh, kỷ luật 0.5%–1% càng quan trọng hơn nữa. Xem thêm{" "}
          <Link href="/guides/xauusd-gold-pips-lot-size">cách tính pip &amp; lot Vàng chuẩn xác</Link> hoặc mô phỏng
          tăng trưởng tại <Link href="/compounding-calculator">Công cụ tính Lãi Kép</Link>.
        </p>
      </>
    );
  }

  return (
    <>
      <p>
        Ask experienced traders for a single piece of advice and many will give the same answer: never risk more than
        about 1% of your account on one trade. It sounds like folk wisdom, but the rule rests on straightforward
        mathematics. This article walks through that maths so you can see exactly why small, consistent risk is the
        foundation of long-term survival in forex and gold trading.
      </p>

      <h2>What the 1% Risk Rule Actually Says</h2>
      <p>
        The rule states that the maximum loss on any individual trade, if the stop loss is hit, should not exceed 1% of
        your current account balance. It does <strong>not</strong> mean using 1% of your margin, or buying a position
        worth 1% of your balance. On a $10,000 account, it means that the distance between your entry and your stop,
        multiplied by your position size, should equal no more than $100.
      </p>
      <Callout title="In practice">
        Risk Amount = Balance × 1%. Then Lot Size = Risk Amount ÷ (Stop Loss in pips × Pip Value per lot). The{" "}
        <Link href="/" className="font-medium text-[var(--accent-gold)] hover:underline">
          position size calculator
        </Link>{" "}
        performs this calculation instantly.
      </Callout>

      <h2>Proof 1: Losing Streaks Are Inevitable</h2>
      <p>
        Every strategy experiences runs of consecutive losses, and they are longer than intuition suggests. Using exact
        probability calculations for independent trades, here is the chance of experiencing at least one losing streak
        of a given length:
      </p>
      <DataTable
        head={["Win rate", "Number of trades", "Streak length", "Probability"]}
        rows={[
          ["50%", "100", "6+ losses", "54.6%"],
          ["50%", "100", "8+ losses", "17.0%"],
          ["50%", "500", "8+ losses", "62.5%"],
          ["40%", "100", "8+ losses", "49.0%"],
          ["40%", "200", "10+ losses", "38.0%"],
        ]}
      />
      <p>
        A trader with a 40% win rate, which is perfectly normal for a trend-following system with a high reward ratio,
        has better than a one-in-three chance of hitting ten losses in a row within 200 trades. Your risk per trade must
        be chosen so that such a streak is survivable, not catastrophic.
      </p>

      <h2>Proof 2: Drawdowns Are Asymmetric</h2>
      <p>
        If you lose a percentage of your account, you need a larger percentage gain to recover, because the gain is
        earned on a smaller base. The relationship is: Required Gain = Loss ÷ (1 − Loss).
      </p>
      <DrawdownAsymmetryVisual />
      <DataTable
        head={["Account drawdown", "Gain needed to break even"]}
        rows={[
          ["5%", "5.3%"],
          ["10%", "11.1%"],
          ["25%", "33.3%"],
          ["40%", "66.7%"],
          ["60%", "150.0%"],
        ]}
      />
      <p>
        Below roughly 20% drawdown, recovery is manageable. Beyond that, the required gain accelerates sharply, and the
        psychological pressure to trade larger to &ldquo;win it back&rdquo; tends to make matters worse.
      </p>

      <h2>Proof 3: How Many Losses Can Each Risk Level Survive?</h2>
      <p>
        Combining the two ideas gives the most practical test. The table below shows how many consecutive losing trades
        it takes to reach common drawdown thresholds when each trade risks a fixed percentage of the current balance.
      </p>
      <DataTable
        head={["Risk per trade", "Losses to −5%", "Losses to −10%", "Drawdown after 20 losses"]}
        rows={[
          ["0.5%", "11", "22", "−9.5%"],
          ["1%", "6", "11", "−18.2%"],
          ["2%", "3", "6", "−33.2%"],
          ["5%", "1", "3", "−64.2%"],
        ]}
      />
      <p>
        At 1% risk, you need eleven straight losses to lose 10% of your account, an event that is uncommon but
        recoverable. At 2% risk, just six losses produce the same damage, and at 5% risk a 20-trade losing streak, which
        the earlier table shows is far from impossible, would leave you needing a gain of almost 180% to break even.
      </p>

      <h2>Why the Rule Matters Even More for Gold</h2>
      <p>
        Gold (XAU/USD) regularly moves several dollars within minutes during major news releases, and that volatility
        frequently tempts traders into either very tight stops or oversized positions. Gold also introduces a common
        unit error: confusing points with pips can inflate real risk by a factor of ten. Keeping a strict percentage cap
        acts as a safeguard, because the size is always derived from the stop distance and the account balance rather
        than from instinct. Our{" "}
        <Link href="/guides/xauusd-gold-pips-lot-size">gold pip and lot size guide</Link> explains these conversions in
        detail.
      </p>

      <h2>Is 1% Always the Right Number?</h2>
      <p>The 1% figure is a widely used guideline, not a law. Sensible variations include:</p>
      <ul>
        <li>
          <strong>0.25%–0.5%</strong> for prop firm evaluations with tight daily loss limits, or while testing a new
          strategy.
        </li>
        <li>
          <strong>1%</strong> as a general-purpose ceiling for an established strategy on a personal account.
        </li>
        <li>
          <strong>Up to 2%</strong> only for traders with a long, documented track record and a strategy with a proven
          positive expectancy.
        </li>
      </ul>
      <p>
        Whatever level you choose, consistency is what makes the maths work. Risking 0.5% on some trades and 4% on
        others destroys the predictability that the rule is designed to create.
      </p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Losing streaks of six to ten trades are statistically normal over a few hundred trades.</li>
        <li>Losses are asymmetric: deeper drawdowns require disproportionately larger gains to recover.</li>
        <li>At 1% risk, eleven consecutive losses are needed to reach a 10% drawdown.</li>
        <li>Always size positions from your stop distance, never pick a lot size first.</li>
      </ul>
      <p>
        To see how a disciplined risk level translates into long-term growth, try the{" "}
        <Link href="/compounding-calculator">compounding calculator</Link> with a modest gain per period.
      </p>
    </>
  );
}
