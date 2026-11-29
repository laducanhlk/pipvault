import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import BilingualBlock from "@/components/BilingualBlock";
import { LAST_UPDATED, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing your use of PipVault trading calculators, educational guides, and Pro/Premium subscriptions.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      titleVi="Điều Khoản Dịch Vụ"
      intro="By accessing or using PipVault, you agree to these terms. Please read them carefully."
      introVi="Khi truy cập hoặc sử dụng PipVault, bạn đồng ý tuân thủ các điều khoản dịch vụ dưới đây."
      updated={LAST_UPDATED}
    >
      <BilingualBlock
        en={
          <>
            <h2 className="!mt-0">1. Acceptance of Terms</h2>
            <p>
              These Terms of Service govern your access to and use of PipVault (pipvault.online), its calculators,
              educational guides, and optional paid subscriptions (Standard, Pro, and Premium).
            </p>
            <h2>2. Educational Use &amp; No Financial Advice</h2>
            <p>
              All calculators and guides on PipVault are provided strictly for mathematical and educational purposes.
              Always verify calculations with your broker before placing any trade. See our{" "}
              <Link href="/disclaimer">Financial &amp; Investment Risk Disclaimer</Link>.
            </p>
            <h2>3. Accounts &amp; Subscriptions</h2>
            <ul>
              <li>
                <strong>Standard (Free):</strong> Core calculators and guides are free, supported by Google AdSense.
              </li>
              <li>
                <strong>Pro ($14.99/month) &amp; Premium ($29/month):</strong> Unlock ad-free usage, cloud sync, and
                advanced prop-desk tools. Annual billing includes a 20% discount.
              </li>
              <li>
                <strong>Refunds:</strong> Contact <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> within 7 days
                of purchase for billing support or refund review.
              </li>
            </ul>
            <h2>4. Limitation of Liability</h2>
            <p>
              The Site is provided &ldquo;as is&rdquo;. PipVault is not liable for any trading losses, lost profits, or
              damages arising from your use of our tools.
            </p>
          </>
        }
        vi={
          <>
            <h2 className="!mt-0">1. Chấp Nhận Điều Khoản</h2>
            <p>
              Các Điều khoản Dịch vụ này điều chỉnh việc bạn truy cập và sử dụng website PipVault, các công cụ tính
              toán, bài viết kiến thức và các gói thành viên trả phí (Standard, Pro, Premium).
            </p>
            <h2>2. Mục Đích Giáo Dục &amp; Không Tư Vấn Tài Chính</h2>
            <p>
              Mọi công cụ và bài viết trên PipVault chỉ phục vụ mục đích tính toán toán học và giáo dục. Bạn luôn cần tự
              kiểm tra lại thông số với sàn giao dịch trước khi đặt lệnh. Xem thêm{" "}
              <Link href="/disclaimer">Tuyên Bố Miễn Trừ Trách Nhiệm</Link>.
            </p>
            <h2>3. Tài Khoản &amp; Gói Thành Viên</h2>
            <ul>
              <li>
                <strong>Standard (Miễn phí):</strong> Miễn phí các công cụ lõi và tài liệu, duy trì bằng quảng cáo
                Google AdSense.
              </li>
              <li>
                <strong>Pro ($14.99/tháng) &amp; Premium ($29/tháng):</strong> Mở khóa giao diện không quảng cáo, đồng bộ
                Cloud không giới hạn và công cụ quản lý đa quỹ. Mua theo năm được giảm 20%.
              </li>
              <li>
                <strong>Hoàn tiền &amp; Hỗ trợ:</strong> Liên hệ{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> trong vòng 7 ngày nếu cần hỗ trợ thanh toán hoặc
                xem xét hoàn tiền.
              </li>
            </ul>
            <h2>4. Giới Hạn Trách Nhiệm</h2>
            <p>
              Website được cung cấp nguyên trạng. PipVault không chịu trách nhiệm cho bất kỳ khoản thua lỗ giao dịch hay
              thiệt hại tài chính nào phát sinh từ việc sử dụng công cụ.
            </p>
          </>
        }
      />
    </LegalPage>
  );
}
