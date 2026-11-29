"use client";

import Link from "next/link";
import { Callout, DataTable } from "@/components/Prose";
import { useLang } from "@/components/LanguageProvider";

export default function ForexTradingSessions() {
  const { lang } = useLang();

  if (lang === "vi") {
    return (
      <>
        <p>
          Thị trường Forex và Vàng (XAU/USD) mở cửa 24 giờ mỗi ngày từ thứ Hai đến thứ Sáu, nhưng thanh khoản và biên độ
          dao động không bao giờ phân bổ đều. Giao dịch đúng khung giờ có thanh khoản cao giúp giảm chi phí spread, hạn
          chế trượt giá và tăng xác suất giá chạy thẳng tới mục tiêu Take Profit.
        </p>

        <h2>4 Phiên Giao Dịch Chính &amp; Quy Đổi Giờ Việt Nam (GMT+7)</h2>
        <p>
          Hiểu rõ thời điểm các ngân hàng lớn tại Sydney, Tokyo, London và New York mở cửa là bước đầu tiên để xây dựng
          lịch giao dịch khoa học:
        </p>
        <DataTable
          head={["Phiên", "Giờ Việt Nam (Mùa hè)", "Giờ Việt Nam (Mùa đông)", "Đặc điểm thanh khoản"]}
          rows={[
            ["Sydney", "04:00 – 13:00", "05:00 – 14:00", "Thấp, dễ giãn spread đầu ngày"],
            ["Tokyo (Á)", "06:00 – 15:00", "07:00 – 16:00", "Trung bình, tích lũy biên hẹp, mạnh ở JPY/AUD"],
            ["London (Âu)", "14:00 – 23:00", "15:00 – 00:00", "Rất cao (~35% khối lượng toàn cầu), dễ breakout"],
            ["New York (Mỹ)", "19:00 – 04:00", "20:00 – 05:00", "Cực mạnh với USD & XAU/USD, nhiều tin kinh tế"],
          ]}
        />

        <h2>Khung Giờ Vàng: Giao Thoa London – New York</h2>
        <p>
          Từ <strong>19:00 đến 23:00 giờ Việt Nam</strong> (20:00 – 00:00 vào mùa đông), cả hai trung tâm tài chính lớn
          nhất thế giới là London và New York cùng hoạt động song song. Hơn 50% tổng khối lượng giao dịch Forex và Vàng
          trong ngày tập trung ở 4 tiếng này.
        </p>
        <Callout title="Lưu ý quan trọng cho trader XAU/USD">
          Vàng (XAU/USD) thường đi ngang tích lũy suốt phiên Á, tạo bẫy quét thanh khoản đầu phiên Âu (14:00–15:30), rồi
          bùng nổ xu hướng chính khi Mỹ công bố dữ liệu kinh tế (CPI, NFP, PMI, lãi suất Fed) vào 19:30 hoặc 20:30 giờ
          Việt Nam. Luôn tính lại khối lượng lot theo biên độ Stop Loss rộng hơn bằng{" "}
          <Link href="/" className="font-medium text-[var(--accent-gold)] hover:underline">
            Công cụ tính Lot Size
          </Link>
          .
        </Callout>

        <h2>So Sánh Biên Độ Trung Bình (Pip) Theo Phiên</h2>
        <DataTable
          head={["Cặp tiền / Tài sản", "Phiên Á", "Phiên Âu", "Giao thoa Âu – Mỹ"]}
          rows={[
            ["EUR/USD", "25 – 35 pips", "55 – 75 pips", "70 – 95 pips"],
            ["GBP/USD", "30 – 45 pips", "75 – 105 pips", "90 – 120 pips"],
            ["USD/JPY", "40 – 60 pips", "55 – 80 pips", "75 – 100 pips"],
            ["XAU/USD (Vàng)", "80 – 140 pips", "160 – 260 pips", "220 – 380+ pips"],
          ]}
        />

        <h2>3 Khung Giờ Nên Hạn Chế Vào Lệnh Mới</h2>
        <ul>
          <li>
            <strong>Giờ giao ngày (04:00 – 05:15 giờ VN):</strong> Ngân hàng kết sổ rollover, spread có thể giãn gấp 5–10
            lần bình thường và dễ quét Stop Loss vô lý.
          </li>
          <li>
            <strong>15 phút trước &amp; sau tin Đỏ (CPI, NFP, FOMC):</strong> Trượt giá (slippage) lớn có thể khiến lệnh
            lỗ vượt mức giới hạn ngày trên tài khoản quỹ. Xem thêm{" "}
            <Link href="/guides/spread-slippage-hidden-costs">phân tích chi phí spread &amp; trượt giá</Link>.
          </li>
          <li>
            <strong>Chiều tối Thứ Sáu sau 22:00 giờ VN:</strong> Các quỹ lớn đóng trạng thái cuối tuần, giá dễ giật hai
            chiều khó lường và có rủi ro gap giá mở cửa Thứ Hai.
          </li>
        </ul>

        <h2>Cách Chọn Phiên Phù Hợp Với Phong Cách Của Bạn</h2>
        <p>
          Nếu bạn đánh theo xu hướng (Trend Following / Breakout), hãy tập trung vào đầu phiên London và giao thoa
          London–New York. Nếu bạn giao dịch hồi quy về trung bình (Mean Reversion / Range), phiên Á lại ổn định hơn.
          Quan trọng nhất: hãy ghi lại khung giờ vào lệnh vào{" "}
          <Link href="/journal">Nhật Ký Giao Dịch</Link> trong 30 lệnh liên tiếp để dữ liệu tự chỉ ra phiên nào mang lại
          tỷ lệ thắng cao nhất cho chính bạn.
        </p>
      </>
    );
  }

  return (
    <>
      <p>
        Forex and spot gold (XAU/USD) trade 24 hours a day from Monday to Friday, yet liquidity and volatility are never
        distributed evenly. Trading during high-liquidity windows tightens spreads, reduces slippage, and gives setups
        the momentum needed to reach Take Profit cleanly.
      </p>

      <h2>The Four Major Trading Sessions (UTC &amp; EST)</h2>
      <p>
        Understanding when institutional desks in Sydney, Tokyo, London, and New York open is the foundation of a
        structured trading schedule:
      </p>
      <DataTable
        head={["Session", "UTC (Summer)", "New York (EDT)", "Liquidity Profile"]}
        rows={[
          ["Sydney", "21:00 – 06:00", "17:00 – 02:00", "Thin liquidity, wider rollover spreads"],
          ["Tokyo (Asian)", "00:00 – 09:00", "20:00 – 05:00", "Moderate; tight ranges, active JPY & AUD"],
          ["London (European)", "07:00 – 16:00", "03:00 – 12:00", "Deepest FX volume (~35% global share)"],
          ["New York (US)", "12:00 – 21:00", "08:00 – 17:00", "Peak USD & Gold volatility, macro releases"],
        ]}
      />

      <h2>The Golden Window: London–New York Overlap</h2>
      <p>
        Between <strong>12:00 and 16:00 UTC</strong> (08:00–12:00 New York), both London and New York institutional
        desks are active simultaneously. Over half of daily FX and gold volume concentrates in this four-hour window.
      </p>
      <Callout title="Gold (XAU/USD) execution note">
        Spot gold frequently consolidates during Asia, sweeps range liquidity at the London open, and delivers its main
        directional expansion around US macro releases (CPI, NFP, PMI, FOMC). Always recalibrate lot size when volatility
        widens your stop distance using the{" "}
        <Link href="/" className="font-medium text-[var(--accent-gold)] hover:underline">
          Position Size Calculator
        </Link>
        .
      </Callout>

      <h2>Typical Session Pip Ranges by Instrument</h2>
      <DataTable
        head={["Instrument", "Asian Session", "London Session", "London–NY Overlap"]}
        rows={[
          ["EUR/USD", "25 – 35 pips", "55 – 75 pips", "70 – 95 pips"],
          ["GBP/USD", "30 – 45 pips", "75 – 105 pips", "90 – 120 pips"],
          ["USD/JPY", "40 – 60 pips", "55 – 80 pips", "75 – 100 pips"],
          ["XAU/USD (Gold)", "80 – 140 pips", "160 – 260 pips", "220 – 380+ pips"],
        ]}
      />

      <h2>Three Windows to Avoid Opening Fresh Trades</h2>
      <ul>
        <li>
          <strong>Daily Rollover (21:00 – 22:15 UTC):</strong> Bank settlement widens spreads 5x–10x and triggers
          unnecessary stop-outs on tight stops.
        </li>
        <li>
          <strong>High-Impact News Spikes (CPI, NFP, FOMC):</strong> Severe slippage can turn a 1% planned loss into a
          2.5% hit and violate prop firm daily limits. Read our{" "}
          <Link href="/guides/spread-slippage-hidden-costs">spread and slippage cost breakdown</Link>.
        </li>
        <li>
          <strong>Late Friday Session (after 15:00 UTC):</strong> Institutional profit-taking creates erratic whipsaws
          and weekend gap risk.
        </li>
      </ul>

      <h2>Match Your Strategy to the Session</h2>
      <p>
        Trend-following and breakout systems thrive during the London open and London–New York overlap, whereas
        mean-reversion systems often perform better in Asia. Tag every entry by session inside your{" "}
        <Link href="/journal">Trade Journal</Link> across 30+ trades to let real expectancy data dictate your schedule.
      </p>
    </>
  );
}
