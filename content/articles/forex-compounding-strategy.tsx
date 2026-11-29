"use client";

import Link from "next/link";
import { Callout, DataTable } from "@/components/Prose";
import { useLang } from "@/components/LanguageProvider";

export default function ForexCompoundingStrategy() {
  const { lang } = useLang();

  if (lang === "vi") {
    return (
      <>
        <p>
          Lãi kép (Compounding) là động cơ mạnh nhất giúp tài khoản nhỏ tăng trưởng bền vững mà không cần đánh bạc bằng
          đòn bẩy cực đại. Tuy nhiên, phần lớn trader lại áp dụng sai lãi kép khi kỳ vọng nhân đôi tài khoản mỗi tháng —
          dẫn đến rủi ro quá tải và cháy tài khoản ngay ở chuỗi thua đầu tiên.
        </p>

        <h2>Bản Chất Toán Học Của Lãi Kép Trong Trading</h2>
        <p>
          Thay vì vào cố định 0.10 lot cho mọi lệnh bất kể tài khoản tăng hay giảm, chiến lược lãi kép giữ{" "}
          <strong>tỷ lệ phần trăm rủi ro cố định</strong> (ví dụ 1% mỗi lệnh) trên số dư hiện tại. Khi tài khoản tăng,
          khối lượng lot tăng đều theo tỷ lệ; khi tài khoản giảm (drawdown), khối lượng lot tự động co lại để bảo vệ vốn.
        </p>
        <Callout title="Công thức tăng trưởng lãi kép">
          Vốn cuối kỳ = Vốn ban đầu × (1 + Tỷ suất lợi nhuận/tháng)<sup>Số tháng</sup>. Thử nhập con số thực tế của bạn
          tại{" "}
          <Link href="/compounding-calculator" className="font-medium text-[var(--accent-gold)] hover:underline">
            Công cụ tính Lãi Kép
          </Link>{" "}
          để xem bảng tăng trưởng từng tháng.
        </Callout>

        <h2>Mục Tiêu 5% – 8%/Tháng Tạo Ra Kết Quả Lớn Ra Sao?</h2>
        <p>
          Nhiều trader mới xem thường mức lợi nhuận 5% mỗi tháng vì thấy &ldquo;chậm&rdquo;. Nhưng hãy nhìn vào sức mạnh
          của 5% và 8% mỗi tháng khi duy trì kỷ luật trong 12 đến 24 tháng trên tài khoản ban đầu $5,000:
        </p>
        <DataTable
          head={["Mục tiêu / tháng", "Sau 6 tháng", "Sau 12 tháng", "Sau 24 tháng", "Mức rủi ro khuyến nghị"]}
          rows={[
            ["3% / tháng", "$5,970", "$7,129", "$10,164", "0.5% / lệnh"],
            ["5% / tháng", "$6,700", "$8,979", "$16,125", "0.75% – 1.0% / lệnh"],
            ["8% / tháng", "$7,934", "$12,591", "$31,706", "1.0% / lệnh"],
            ["20% / tháng (quá nóng)", "Dễ cháy sớm", "Không bền vững", "Hiếm khi tồn tại", "Rủi ro quá cao (>3%)"],
          ]}
        />

        <h2>3 Sai Lầm Khiến Chiến Lược Lãi Kép Sụp Đổ</h2>
        <ul>
          <li>
            <strong>Tăng lot quá sớm sau vài lệnh thắng:</strong> Chỉ nên cập nhật lại mức vốn chuẩn (base balance) theo
            từng tuần hoặc từng tháng, tránh tăng lot ngay sau một chuỗi thắng may mắn rồi gặp lệnh thua lớn.
          </li>
          <li>
            <strong>Không giảm lot khi rơi vào Drawdown:</strong> Lãi kép hoạt động hai chiều. Nếu tài khoản giảm 10%,
            rủi ro 1% lúc này phải tính trên số dư 90% còn lại — đây là cơ chế phanh an toàn tự nhiên.
          </li>
          <li>
            <strong>Bỏ qua rút lợi nhuận định kỳ:</strong> Các trader quỹ chuyên nghiệp thường rút 30%–50% lợi nhuận
            cuối tháng và chỉ tái đầu tư phần còn lại để giảm áp lực tâm lý khi vốn phình to.
          </li>
        </ul>

        <h2>Kế Hoạch Áp Dụng Thực Tế</h2>
        <p>
          Kết hợp <Link href="/guides/one-percent-risk-rule">quy tắc rủi ro 1%</Link> với mục tiêu thực tế 4%–8% mỗi
          tháng, tái cân bằng khối lượng lot vào đầu mỗi tuần bằng{" "}
          <Link href="/">Công cụ tính Lot Size</Link>, và kiểm tra khả năng chịu đựng chuỗi thua tại{" "}
          <Link href="/compounding-calculator">Công cụ Lãi Kép</Link>. Kỷ luật đều đặn 18 tháng luôn thắng những pha
          đánh tất tay 18 ngày.
        </p>
      </>
    );
  }

  return (
    <>
      <p>
        Compounding is the most reliable mathematical engine for growing a modest trading account without resorting to
        reckless leverage. Yet most retail traders misuse compounding by targeting unrealistic 30%–50% monthly returns,
        forcing oversized risk that blows up during the very first losing streak.
      </p>

      <h2>How Dynamic Compounding Actually Works</h2>
      <p>
        Instead of trading a static 0.10 lot regardless of account equity, dynamic compounding fixes your{" "}
        <strong>risk percentage per trade</strong> (for example 1% of current balance). As equity grows, position sizes
        scale smoothly upward; during a drawdown, position sizes automatically shrink to preserve capital.
      </p>
      <Callout title="Compounding formula">
        Ending Equity = Starting Balance × (1 + Monthly Return)<sup>Months</sup>. Model your own conservative growth
        curve with the{" "}
        <Link href="/compounding-calculator" className="font-medium text-[var(--accent-gold)] hover:underline">
          Compounding Calculator
        </Link>
        .
      </Callout>

      <h2>Why 5%–8% Monthly Outperforms Aggressive Gambling</h2>
      <p>
        New traders often dismiss 5% per month as &ldquo;too slow.&rdquo; Look at what steady, institutional-style
        returns produce on a $5,000 starting balance over 12 to 24 months:
      </p>
      <DataTable
        head={["Monthly Target", "6 Months", "12 Months", "24 Months", "Typical Risk / Trade"]}
        rows={[
          ["3% / month", "$5,970", "$7,129", "$10,164", "0.5% per trade"],
          ["5% / month", "$6,700", "$8,979", "$16,125", "0.75% – 1.0% per trade"],
          ["8% / month", "$7,934", "$12,591", "$31,706", "1.0% per trade"],
          ["20%+ / month", "High blow-up risk", "Unsustainable", "Rarely survives", "Excessive (>3%)"],
        ]}
      />

      <h2>Three Mistakes That Break Compounding Plans</h2>
      <ul>
        <li>
          <strong>Scaling lot sizes emotionally after hot streaks:</strong> Recalculate your base risk weekly or
          monthly rather than cranking up risk after two lucky winners.
        </li>
        <li>
          <strong>Refusing to scale down in drawdown:</strong> Compounding works symmetrically. If equity drops 10%,
          your 1% risk dollar amount must also drop 10% to cushion the losing streak.
        </li>
        <li>
          <strong>Never paying yourself:</strong> Many funded traders withdraw 30%–50% of monthly profits and compound
          the remainder so emotional pressure stays low as nominal dollar risk rises.
        </li>
      </ul>

      <h2>Putting It Into Action</h2>
      <p>
        Pair the <Link href="/guides/one-percent-risk-rule">1% risk rule</Link> with a realistic 4%–8% monthly goal,
        recalculate lot size every setup in the <Link href="/">Position Size Calculator</Link>, and stress-test losing
        streaks inside the <Link href="/compounding-calculator">Compounding Calculator</Link>.
      </p>
    </>
  );
}
