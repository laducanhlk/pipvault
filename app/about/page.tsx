import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import BilingualBlock from "@/components/BilingualBlock";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About PipVault – Free, Privacy-First Trading Risk Tools",
  description:
    "PipVault builds free, privacy-first risk management calculators and educational guides for retail forex, gold and crypto traders. Learn about our mission and principles.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPage
      title="About PipVault"
      titleVi="Về PipVault"
      intro="Free, privacy-first risk management tools that help retail traders size positions correctly and understand the math behind every trade."
      introVi="Bộ công cụ quản lý vốn miễn phí, ưu tiên quyền riêng tư giúp trader tính khối lượng chuẩn xác và nắm vững toán học đằng sau mỗi lệnh."
    >
      <BilingualBlock
        en={
          <>
            <h2 className="!mt-0">Our Mission</h2>
            <p>
              Most retail traders who lose money do not fail because of a lack of strategies; they fail because of poor
              risk management. Oversized positions, misunderstood pip values and unrealistic growth expectations account
              for a large share of blown accounts and failed prop firm evaluations. PipVault exists to make accurate
              risk calculations fast, free and accessible to everyone.
            </p>
            <h2>What We Offer</h2>
            <ul>
              <li>
                <strong><Link href="/">Position Size Calculator</Link></strong> — exact standard, mini and micro lot
                sizes for major forex pairs, gold (XAU/USD), JPY pairs, Bitcoin and VND accounts.
              </li>
              <li>
                <strong><Link href="/compounding-calculator">Compounding Calculator</Link></strong> — realistic growth
                projections with partial profit withdrawal modelling.
              </li>
              <li>
                <strong><Link href="/risk-reward-calculator">Risk/Reward Tool</Link></strong> — instant risk-to-reward
                ratios and breakeven win rates.
              </li>
              <li>
                <strong><Link href="/journal">Trade Journal</Link> &amp; <Link href="/prop-tracker">Prop Firm Tracker</Link></strong>{" "}
                — real-time equity curve tracking and daily drawdown guardrails.
              </li>
            </ul>
            <h2>Our Principles</h2>
            <p>
              Every core calculation runs entirely in your browser. We never sell your personal data, we show every
              formula transparently, and we provide educational tools — never financial advice. Contact us at{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
            </p>
          </>
        }
        vi={
          <>
            <h2 className="!mt-0">Sứ Mệnh Của Chúng Tôi</h2>
            <p>
              Phần lớn trader cá nhân thua lỗ không phải vì thiếu chiến lược, mà vì quản lý rủi ro kém: vào khối lượng
              quá lớn, nhầm lẫn giá trị pip (đặc biệt trên Vàng XAU/USD) và đặt kỳ vọng tăng trưởng phi thực tế.
              PipVault ra đời để giúp mọi trader tiếp cận công cụ tính rủi ro chuẩn xác, nhanh chóng và hoàn toàn miễn
              phí.
            </p>
            <h2>Những Gì PipVault Cung Cấp</h2>
            <ul>
              <li>
                <strong><Link href="/">Công Cụ Tính Lot Size</Link></strong> — tính chính xác Standard, Mini, Micro lot
                cho Forex, Vàng (XAU/USD), cặp JPY, Bitcoin và tài khoản VND.
              </li>
              <li>
                <strong><Link href="/compounding-calculator">Công Cụ Tính Lãi Kép</Link></strong> — mô phỏng tăng trưởng
                kèm rút lãi định kỳ.
              </li>
              <li>
                <strong><Link href="/risk-reward-calculator">Công Cụ R:R &amp; Winrate</Link></strong> — tính nhanh tỷ lệ
                rủi ro/lợi nhuận và tỷ lệ thắng hòa vốn.
              </li>
              <li>
                <strong><Link href="/journal">Nhật Ký Giao Dịch</Link> &amp; <Link href="/prop-tracker">Theo Dõi Quỹ Prop Firm</Link></strong>{" "}
                — theo dõi đường Equity Curve và giới hạn lỗ ngày trực tiếp.
              </li>
            </ul>
            <h2>Nguyên Tắc Hoạt Động</h2>
            <p>
              Mọi phép tính cơ bản chạy trực tiếp trên trình duyệt để bảo vệ tuyệt đối quyền riêng tư của bạn. PipVault
              là nền tảng công cụ giáo dục, không cung cấp tín hiệu hay lời khuyên đầu tư. Liên hệ chúng tôi qua{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
            </p>
          </>
        }
      />
    </LegalPage>
  );
}
