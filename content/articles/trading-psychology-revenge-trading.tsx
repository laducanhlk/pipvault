"use client";

import Link from "next/link";
import { Callout, DataTable } from "@/components/Prose";
import { useLang } from "@/components/LanguageProvider";

export default function TradingPsychologyRevenge() {
  const { lang } = useLang();

  if (lang === "vi") {
    return (
      <>
        <p>
          Rất ít trader cháy tài khoản chỉ vì một lệnh phân tích sai. Phần lớn các vụ cháy tài khoản và rớt quỹ Prop
          Firm xảy ra trong <strong>60 phút mất kiểm soát sau một lệnh thua đầu tiên</strong> — hiện tượng gọi là{" "}
          <em>Revenge Trading</em> (giao dịch trả thù thị trường) hoặc <em>Tilt</em>.
        </p>

        <h2>Vòng Xoáy Tâm Lý Của Revenge Trading</h2>
        <p>
          Khi lệnh vừa chạm Stop Loss rồi giá lập tức quay đầu đi đúng hướng bạn dự đoán, não bộ tiết ra phản ứng căng
          thẳng tương tự nỗi đau thể chất. Thay vì chấp nhận khoản lỗ −1% như chi phí kinh doanh bình thường, bản năng
          thúc đẩy bạn &ldquo;gỡ lại ngay lập tức&rdquo; bằng cách tăng gấp đôi lot ở một điểm vào kém chất lượng.
        </p>
        <DataTable
          head={["Giai đoạn", "Hành vi điển hình", "Thiệt hại tích lũy"]}
          rows={[
            ["Lệnh 1 (Đúng kế hoạch)", "Vào đúng setup, chạm SL bình thường", "−1.0% (An toàn)"],
            ["Lệnh 2 (Cố gỡ nhanh)", "Vào lệnh đuổi theo giá, tăng rủi ro lên 2%", "−3.0% (Cảnh báo)"],
            ["Lệnh 3 (Mất bình tĩnh)", "Bỏ qua xác nhận, tăng lot 4% để về bờ", "−7.0% (Rớt quỹ ngày)"],
            ["Lệnh 4 (Hoảng loạn)", "Gồng lỗ, xóa SL hoặc nhồi lệnh ngược sóng", "Cháy tài khoản"],
          ]}
        />

        <h2>Hệ Thống Chặn Đứng Tilt Bằng Quy Tắc Cứng (Circuit Breakers)</h2>
        <p>
          Đừng trông chờ vào &ldquo;ý chí&rdquo; lúc đang nóng giận — ý chí luôn yếu nhất khi bạn vừa mất tiền. Các quỹ
          giao dịch chuyên nghiệp dùng <strong>cầu dao tự ngắt (Circuit Breakers)</strong> được viết ra từ trước:
        </p>
        <Callout title="Bộ 3 cầu dao bảo vệ tài khoản">
          <strong>1. Giới hạn lỗ ngày cứng (Max Daily Loss):</strong> Dừng giao dịch ngay lập tức nếu lỗ chạm −2% (hoặc
          −2R) trong ngày, đóng phần mềm đến hết phiên. Theo dõi trực tiếp tại{" "}
          <Link href="/prop-tracker" className="font-medium text-[var(--accent-gold)] hover:underline">
            Prop Firm Drawdown Tracker
          </Link>
          .<br />
          <strong>2. Quy tắc hạ nhiệt 30 phút:</strong> Sau mỗi lệnh chạm Stop Loss, bắt buộc rời màn hình ít nhất 30
          phút trước khi được phép mở biểu đồ lại.<br />
          <strong>3. Giảm một nửa rủi ro sau 2 lệnh thua:</strong> Nếu thua 2 lệnh liên tiếp, hạ rủi ro từ 1% xuống 0.5%
          cho đến khi lấy lại nhịp thắng.
        </Callout>

        <h2>Checklist 10 Giây Trước Khi Bấm Nút Đặt Lệnh</h2>
        <ul>
          <li>Khoảng cách Stop Loss và số Lot đã được tính chuẩn qua <Link href="/">Công cụ tính Lot Size</Link> chưa?</li>
          <li>Lệnh này có nằm trong khung giờ thanh khoản tốt và ngoài giờ tin Đỏ không?</li>
          <li>Nếu lệnh này chạm Stop Loss ngay sau 5 phút, tâm lý và giới hạn drawdown ngày của tôi có vẫn hoàn toàn ổn không?</li>
          <li>Tôi đang vào lệnh vì <strong>thị trường cho tín hiệu</strong>, hay vì <strong>tôi muốn gỡ lệnh vừa thua</strong>?</li>
        </ul>

        <p>
          Nếu câu trả lời cho bất kỳ câu hỏi nào là &ldquo;Không&rdquo;, hãy đứng ngoài. Không vào lệnh cũng là một vị
          thế giao dịch chuyên nghiệp. Kết hợp kỷ luật này với việc ghi chép đều đặn trong{" "}
          <Link href="/journal">Nhật Ký Giao Dịch</Link> và hiểu rõ{" "}
          <Link href="/guides/prop-firm-drawdown-limits">giới hạn drawdown quỹ Prop Firm</Link> sẽ giúp bạn vượt qua
          90% đám đông ngoài kia.
        </p>
      </>
    );
  }

  return (
    <>
      <p>
        Very few traders blow an account because of a single bad analysis. Most blown accounts and failed prop firm
        challenges happen during <strong>60 emotional minutes after an ordinary losing trade</strong> — a spiral known
        as <em>Revenge Trading</em> or <em>Tilt</em>.
      </p>

      <h2>The Anatomy of a Revenge-Trading Spiral</h2>
      <p>
        When price tags your stop loss and immediately reverses toward your original target, the brain registers a threat
        response similar to physical pain. Instead of accepting a routine −1% business expense, impulse pushes you to
        &ldquo;win it back immediately&rdquo; by doubling size on a low-quality entry.
      </p>
      <DataTable
        head={["Stage", "Typical Behavior", "Cumulative Damage"]}
        rows={[
          ["Trade 1 (Planned)", "Valid setup, normal stop-out", "−1.0% (Normal)"],
          ["Trade 2 (Impatient)", "Chasing price, bumping risk to 2%", "−3.0% (Warning)"],
          ["Trade 3 (On Tilt)", "Skipping confirmation, risking 4% to break even", "−7.0% (Daily breach)"],
          ["Trade 4 (Panic)", "Removing stop loss or averaging into a loser", "Account blown"],
        ]}
      />

      <h2>Replace Willpower With Hard Circuit Breakers</h2>
      <p>
        Never rely on willpower while angry — willpower is weakest right after a loss. Institutional desks enforce
        pre-committed <strong>circuit breakers</strong> before the session even starts:
      </p>
      <Callout title="Three non-negotiable circuit breakers">
        <strong>1. Hard Daily Loss Cap:</strong> Stop trading for the entire day at −2% (or −2R). Monitor your live
        buffer inside the{" "}
        <Link href="/prop-tracker" className="font-medium text-[var(--accent-gold)] hover:underline">
          Prop Firm Drawdown Tracker
        </Link>
        .<br />
        <strong>2. Mandatory 30-Minute Cooldown:</strong> After any stop-out, step away from charts for at least 30
        minutes so cortisol drops before you evaluate another setup.<br />
        <strong>3. Half-Risk Recovery Rule:</strong> After two consecutive losses, cut risk from 1% to 0.5% until you
        book a clean winner.
      </Callout>

      <h2>The 10-Second Pre-Execution Checklist</h2>
      <ul>
        <li>Is my lot size mathematically verified via the <Link href="/">Position Size Calculator</Link>?</li>
        <li>Am I outside high-impact news spikes and daily rollover?</li>
        <li>If this trade hits my stop in five minutes, will my mood and daily drawdown remain completely intact?</li>
        <li>Am I clicking buy/sell because of my <strong>playbook</strong>, or because I want to <strong>erase my last loss</strong>?</li>
      </ul>

      <p>
        If any answer is no, stand down. Flat is a valid position. Pairing hard circuit breakers with a disciplined{" "}
        <Link href="/journal">Trade Journal</Link> and strict{" "}
        <Link href="/guides/prop-firm-drawdown-limits">prop firm drawdown rules</Link> puts you ahead of the vast
        majority of retail traders.
      </p>
    </>
  );
}
