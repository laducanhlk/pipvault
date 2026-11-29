"use client";

import Link from "next/link";
import { Callout, DataTable } from "@/components/Prose";
import { useLang } from "@/components/LanguageProvider";

export default function SpreadSlippageHiddenCosts() {
  const { lang } = useLang();

  if (lang === "vi") {
    return (
      <>
        <p>
          Rất nhiều chiến lược backtest trên biểu đồ nhìn cực kỳ lợi nhuận nhưng khi chạy tài khoản thật lại liên tục
          mòn vốn. Thủ phạm phổ biến nhất không phải do phương pháp sai, mà là <strong>chi phí khớp lệnh ngầm</strong>:
          Spread, Commission và Trượt giá (Slippage) — đặc biệt nghiêm trọng với phong cách Scalping có Stop Loss ngắn.
        </p>

        <h2>Chi Phí Giao Dịch Ăn Mòn Tỷ Lệ R:R Như Thế Nào?</h2>
        <p>
          Giả sử bạn đánh tài khoản Raw Spread với tổng chi phí (spread + commission quy đổi) tương đương{" "}
          <strong>1.5 pips</strong> mỗi lệnh vòng tròn. Hãy xem 1.5 pips này tác động khác nhau ra sao khi Stop Loss của
          bạn là 5 pips so với 30 pips (cùng mục tiêu 1:2 R:R trên biểu đồ):
        </p>
        <DataTable
          head={["Khoảng cách SL", "Chi phí 1.5 pips / SL", "R:R trên biểu đồ", "R:R thực nhận sau phí", "Winrate hòa vốn mới"]}
          rows={[
            ["5 pips (Scalp)", "30.0% rủi ro!", "1 : 2.00", "1 : 1.31", "43.3% (tăng +10%)"],
            ["10 pips (Intraday)", "15.0% rủi ro", "1 : 2.00", "1 : 1.61", "38.3%"],
            ["25 pips (Day trade)", "6.0% rủi ro", "1 : 2.00", "1 : 1.83", "35.3%"],
            ["50 pips (Swing)", "3.0% rủi ro", "1 : 2.00", "1 : 1.91", "34.4%"],
          ]}
        />
        <p>
          Con số biết nói: khi đặt Stop Loss chỉ 5 pips, phí giao dịch 1.5 pips đã ngốn tới <strong>30% rủi ro</strong>{" "}
          ngay khoảnh khắc bạn bấm nút vào lệnh. Tỷ lệ hòa vốn bị đẩy từ 33.3% lên 43.3%, biến một hệ thống có lãi thành
          hệ thống thua lỗ dài hạn.
        </p>

        <Callout title="Cách tính Lot có cộng bù Spread">
          Đừng quên cộng thêm khoảng spread trung bình vào khoảng cách Stop Loss khi tính khối lượng vào lệnh. Ví dụ: SL
          kỹ thuật là 18 pips, spread Vàng trung bình là 2 pips → hãy nhập <strong>20 pips</strong> vào{" "}
          <Link href="/" className="font-medium text-[var(--accent-gold)] hover:underline">
            Công cụ tính Lot Size
          </Link>{" "}
          để số tiền thua thực tế không bao giờ vượt quá ngân sách rủi ro.
        </Callout>

        <h2>Phân Biệt Tài Khoản Standard vs. Raw Spread (ECN)</h2>
        <ul>
          <li>
            <strong>Standard Account (0 commission):</strong> Spread thường 1.2–2.2 pips cho EUR/USD và 2.5–3.5 pips cho
            XAU/USD. Phù hợp với Swing Trader (SL &gt; 40 pips) hoặc tài khoản nhỏ muốn đơn giản.
          </li>
          <li>
            <strong>Raw Spread / ECN ($6–$7/lot):</strong> Spread gần 0.0–0.3 pips cộng phí hoa hồng cố định. Bắt buộc
            phải dùng nếu bạn giao dịch Scalping hoặc Intraday với SL dưới 25 pips.
          </li>
        </ul>

        <h2>4 Cách Giảm Thiểu Trượt Giá (Slippage) Hiệu Quả</h2>
        <ol>
          <li>Ưu tiên dùng <strong>Limit Order</strong> thay vì Market Order khi vào lệnh ở vùng thanh khoản tốt.</li>
          <li>Tránh vào lệnh mới trong 5–10 phút quanh giờ tin mạnh (CPI, NFP, FOMC) và giờ giao ngày 04:00 giờ VN.</li>
          <li>
            Giao dịch tập trung ở các phiên thanh khoản dày nhất — xem{" "}
            <Link href="/guides/forex-trading-sessions-volatility">hướng dẫn chọn phiên giao dịch Forex &amp; Vàng</Link>.
          </li>
          <li>Kiểm tra lại kỳ vọng thực tế sau phí tại <Link href="/guides/risk-reward-vs-win-rate">bài phân tích R:R &amp; Win Rate</Link>.</li>
        </ol>
      </>
    );
  }

  return (
    <>
      <p>
        Countless strategies look brilliantly profitable in chart backtests yet bleed money on live accounts. The silent
        culprit is rarely the entry pattern itself — it is <strong>execution friction</strong>: spread, commission, and
        slippage. The tighter your stop loss, the more aggressively friction erodes your trading edge.
      </p>

      <h2>How 1.5 Pips of Friction Distorts Your True Risk-to-Reward</h2>
      <p>
        Suppose your all-in execution cost (spread + round-turn commission) equals <strong>1.5 pips</strong>. Watch how
        dramatically that identical cost changes a nominal 1:2 R:R setup depending on stop distance:
      </p>
      <DataTable
        head={["Stop Loss", "1.5-Pip Cost % of Risk", "Chart R:R", "Net R:R After Costs", "New Breakeven Win Rate"]}
        rows={[
          ["5 pips (Scalp)", "30.0% of risk!", "1 : 2.00", "1 : 1.31", "43.3% (+10% jump)"],
          ["10 pips (Intraday)", "15.0% of risk", "1 : 2.00", "1 : 1.61", "38.3%"],
          ["25 pips (Day trade)", "6.0% of risk", "1 : 2.00", "1 : 1.83", "35.3%"],
          ["50 pips (Swing)", "3.0% of risk", "1 : 2.00", "1 : 1.91", "34.4%"],
        ]}
      />
      <p>
        With a 5-pip stop, 1.5 pips of friction consumes <strong>30% of your risk budget</strong> the instant you click
        buy or sell, raising your breakeven win rate from 33.3% to 43.3%.
      </p>

      <Callout title="Adjust your stop distance for spread">
        Always add typical spread to your technical stop distance before sizing a trade. If your chart stop is 18 pips
        and gold spreads average 2 pips, enter <strong>20 pips</strong> in the{" "}
        <Link href="/" className="font-medium text-[var(--accent-gold)] hover:underline">
          Position Size Calculator
        </Link>{" "}
        so realized losses stay inside your risk cap.
      </Callout>

      <h2>Standard vs. Raw Spread (ECN) Accounts</h2>
      <ul>
        <li>
          <strong>Standard (Zero Commission):</strong> Wider spreads (1.2–2.2 pips EUR/USD, 2.5–3.5 pips XAU/USD).
          Acceptable for swing traders with 40+ pip stops.
        </li>
        <li>
          <strong>Raw Spread / ECN ($6–$7/lot):</strong> Near-zero raw spreads plus fixed commission. Essential for
          intraday and scalping setups with stops under 25 pips.
        </li>
      </ul>

      <h2>Four Ways to Minimize Slippage</h2>
      <ol>
        <li>Use <strong>Limit Orders</strong> instead of market orders when entering planned zones.</li>
        <li>Avoid opening fresh positions within 5–10 minutes of Tier-1 news (CPI, NFP, FOMC) or daily rollover.</li>
        <li>
          Focus execution on peak liquidity windows — see our{" "}
          <Link href="/guides/forex-trading-sessions-volatility">Forex &amp; Gold sessions guide</Link>.
        </li>
        <li>Verify your net expectancy in our <Link href="/guides/risk-reward-vs-win-rate">R:R vs. Win Rate guide</Link>.</li>
      </ol>
    </>
  );
}
