"use client";

import Link from "next/link";
import { Callout, DataTable } from "@/components/Prose";
import { useLang } from "@/components/LanguageProvider";

export default function TradingJournalGuide() {
  const { lang } = useLang();

  if (lang === "vi") {
    return (
      <>
        <p>
          Hầu hết trader đều biết nên ghi nhật ký giao dịch, nhưng 90% bỏ cuộc sau hai tuần vì chỉ ghi lại giá vào lệnh
          và lời/lỗ mà không rút ra được hành động cụ thể. Một cuốn nhật ký chuẩn quỹ tập trung vào{" "}
          <strong>dữ liệu hành vi và kỳ vọng (Expectancy)</strong> để loại bỏ các lỗi lặp đi lặp lại.
        </p>

        <h2>7 Trường Dữ Liệu Bắt Buộc Phải Có Trong Nhật Ký</h2>
        <p>
          Đừng làm bảng Excel rườm rà 30 cột khiến bạn lười ghi. Chỉ cần 7 thông số cốt lõi sau cho mỗi lệnh là đủ để
          nhìn rõ toàn bộ điểm mạnh và lỗ hổng của hệ thống:
        </p>
        <DataTable
          head={["Trường dữ liệu", "Mục đích phân tích"]}
          rows={[
            ["Cặp tiền & Phiên (Á/Âu/Mỹ)", "Phát hiện cặp tiền hoặc khung giờ đang đốt tiền nhiều nhất"],
            ["Hướng lệnh & Setup", "So sánh hiệu suất giữa các mẫu hình (Breakout, Pullback, Range)"],
            ["% Rủi ro & R:R mục tiêu", "Kiểm tra xem bạn có tuân thủ đúng quy tắc quản lý vốn không"],
            ["Kết quả theo R (R-Multiple)", "Đo lường chuẩn hóa (+2.1R, −1.0R) thay vì chỉ nhìn số tiền"],
            ["Kỷ luật thực thi (Đúng/Sai)", "Tách biệt lệnh thua do xác suất với lệnh thua do phá kỷ luật"],
            ["Trạng thái tâm lý", "Nhận diện FOMO, trả thù thị trường, hoặc chốt non vì sợ hãi"],
            ["Ghi chú ngắn sau lệnh", "1 câu duy nhất: nếu quay lại, bạn có vào lại lệnh này không?"],
          ]}
        />

        <h2>Vì Sao Phải Đo Lường Bằng Bội Số R (R-Multiple)?</h2>
        <p>
          Con số đô-la có thể đánh lừa bạn khi vốn thay đổi. Nếu rủi ro ban đầu của lệnh là $100 (1R) và bạn lãi $250,
          lệnh đó đạt <strong>+2.5R</strong>. Nếu bạn thua $180 do dời Stop Loss xa hơn kế hoạch, lệnh đó là{" "}
          <strong>−1.8R</strong> — một dấu hiệu cảnh báo đỏ về kỷ luật dù tổng tuần đó bạn vẫn đang có lãi.
        </p>
        <Callout title="Mẹo review cuối tuần trong 15 phút">
          Mỗi cuối tuần, lọc toàn bộ lệnh trong{" "}
          <Link href="/journal" className="font-medium text-[var(--accent-gold)] hover:underline">
            Nhật Ký Giao Dịch PipVault
          </Link>{" "}
          và chia làm 2 nhóm: <em>Lệnh đúng kế hoạch</em> và <em>Lệnh phá kỷ luật</em>. Bạn sẽ bất ngờ khi thấy chỉ cần
          xóa bỏ nhóm lệnh phá kỷ luật, đường Equity Curve thường chuyển từ âm sang dương ngay lập tức.
        </Callout>

        <h2>Quy Trình 3 Bước Nâng Cấp Hệ Thống Từ Dữ Liệu Nhật Ký</h2>
        <ol>
          <li>
            <strong>Thu thập đủ mẫu (tối thiểu 30 lệnh):</strong> Không bao giờ thay đổi chiến lược chỉ vì 3–4 lệnh thua
            liên tiếp.
          </li>
          <li>
            <strong>Cắt bỏ 20% setup tệ nhất:</strong> Ví dụ: nếu dữ liệu cho thấy lệnh XAU/USD vào lúc phiên Á có
            winrate dưới 25%, hãy cấm bản thân giao dịch khung giờ đó.
          </li>
          <li>
            <strong>Tối ưu hóa R:R thực tế:</strong> Đối chiếu R:R kế hoạch với R:R thực nhận bằng{" "}
            <Link href="/risk-reward-calculator">Công cụ tính Risk/Reward</Link> để xem bạn có đang chốt lời quá sớm
            so với tiềm năng lệnh hay không.
          </li>
        </ol>
      </>
    );
  }

  return (
    <>
      <p>
        Almost every trader agrees they should keep a journal, yet 90% quit after two weeks because they only log entry
        prices and dollar P&amp;L without extracting actionable insights. An institutional-grade journal tracks{" "}
        <strong>behavioral execution and expectancy</strong> so you systematically eliminate expensive habits.
      </p>

      <h2>The 7 Essential Fields Every Trade Log Needs</h2>
      <p>
        Avoid bloated 30-column spreadsheets that create friction. Track these seven high-signal fields on every trade:
      </p>
      <DataTable
        head={["Field", "Diagnostic Purpose"]}
        rows={[
          ["Instrument & Session", "Pinpoint which pairs or sessions silently drain your equity"],
          ["Direction & Setup Tag", "Compare expectancy across setups (Breakout, Pullback, Range)"],
          ["Planned Risk % & Target R:R", "Verify position-sizing consistency before entry"],
          ["Realized R-Multiple", "Normalize performance (+2.1R, −1.0R) independent of account size"],
          ["Rule Adherence (Yes/No)", "Separate normal probabilistic losses from self-inflicted errors"],
          ["Emotional State", "Expose patterns of FOMO, hesitation, or revenge trading"],
          ["One-Line Post-Mortem", "Would you take this exact setup again with full hindsight?"],
        ]}
      />

      <h2>Why R-Multiples Beat Dollar P&amp;L</h2>
      <p>
        Dollar P&amp;L distorts performance whenever your balance changes. If your planned risk is $100 (1R) and you
        make $250, the trade is <strong>+2.5R</strong>. If you widen your stop and lose $180, the trade is{" "}
        <strong>−1.8R</strong> — an immediate red flag on execution discipline even if the week finished green.
      </p>
      <Callout title="The 15-minute weekend audit">
        Every weekend, review your entries in the{" "}
        <Link href="/journal" className="font-medium text-[var(--accent-gold)] hover:underline">
          PipVault Trade Journal
        </Link>{" "}
        and split them into two buckets: <em>Plan-Compliant Trades</em> vs. <em>Rule-Breaking Trades</em>. For most
        struggling traders, simply eliminating rule-breaking trades flips the equity curve from negative to profitable.
      </Callout>

      <h2>A 3-Step Loop to Turn Logs Into Edge</h2>
      <ol>
        <li>
          <strong>Collect a valid sample (30+ trades):</strong> Never overhaul a strategy after a 3-trade drawdown.
        </li>
        <li>
          <strong>Prune the bottom 20% of setups:</strong> If data shows your Asian-session gold trades average −0.4R,
          ban that session immediately.
        </li>
        <li>
          <strong>Audit planned vs. realized R:R:</strong> Cross-check your exits with the{" "}
          <Link href="/risk-reward-calculator">Risk/Reward Calculator</Link> to uncover premature profit-taking.
        </li>
      </ol>
    </>
  );
}
