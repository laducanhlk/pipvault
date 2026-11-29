import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import BilingualBlock from "@/components/BilingualBlock";
import { LAST_UPDATED, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How PipVault uses essential, analytics, and Google AdSense advertising cookies, and how to manage your preferences.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      titleVi="Chính Sách Cookie"
      intro="Clear details on how PipVault and our partners use cookies and local browser storage."
      introVi="Thông tin minh bạch về cách PipVault và đối tác sử dụng cookie cùng bộ nhớ trình duyệt."
      updated={LAST_UPDATED}
    >
      <BilingualBlock
        en={
          <>
            <h2 className="!mt-0">1. What Are Cookies &amp; Local Storage?</h2>
            <p>
              Cookies are small text files placed on your device. Local storage saves preferences (like Dark/Light theme,
              EN/VI language, and local calculator profiles) directly in your browser without sending them to a server.
            </p>
            <h2>2. Types of Cookies We Use</h2>
            <ul>
              <li>
                <strong>Essential &amp; Preference Storage:</strong> Remembers your theme, language, cookie consent, and
                login session.
              </li>
              <li>
                <strong>Analytics Cookies (Google Analytics):</strong> Collects aggregated traffic statistics to improve
                our tools.
              </li>
              <li>
                <strong>Advertising Cookies (Google AdSense &amp; DoubleClick):</strong> Displays relevant ads on the
                free Standard tier. Pro and Premium accounts do not load ad units.
              </li>
            </ul>
            <h2>3. Managing Your Preferences</h2>
            <p>
              Click &ldquo;Cookie Settings&rdquo; in our footer anytime, or manage Google ad personalization at{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                Google Ads Settings
              </a>
              . Questions? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
            </p>
          </>
        }
        vi={
          <>
            <h2 className="!mt-0">1. Cookie &amp; Bộ Nhớ Cục Bộ Là Gì?</h2>
            <p>
              Cookie là tệp văn bản nhỏ lưu trên thiết bị của bạn. Bộ nhớ trình duyệt (localStorage) lưu các tùy chọn cá
              nhân như giao diện Sáng/Tối, ngôn ngữ Anh/Việt ngay trên máy mà không gửi lên máy chủ.
            </p>
            <h2>2. Các Loại Cookie Chúng Tôi Sử Dụng</h2>
            <ul>
              <li>
                <strong>Cookie Thiết Yếu:</strong> Ghi nhớ giao diện, ngôn ngữ, lựa chọn đồng ý cookie và phiên đăng nhập
                Google.
              </li>
              <li>
                <strong>Cookie Phân Tích (Google Analytics):</strong> Thống kê lượt truy cập tổng hợp để cải thiện tốc độ
                và trải nghiệm.
              </li>
              <li>
                <strong>Cookie Quảng Cáo (Google AdSense &amp; DoubleClick):</strong> Hiển thị quảng cáo phù hợp ở gói
                Standard miễn phí. Tài khoản Pro và Premium hoàn toàn không tải quảng cáo.
              </li>
            </ul>
            <h2>3. Quản Lý Tùy Chọn Của Bạn</h2>
            <p>
              Bạn có thể thay đổi cài đặt bất cứ lúc nào tại nút &ldquo;Cài Đặt Cookie&rdquo; ở chân trang, hoặc tắt cá
              nhân hóa quảng cáo tại{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                Google Ads Settings
              </a>
              . Xem thêm <Link href="/privacy-policy">Chính Sách Bảo Mật</Link> hoặc liên hệ{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
            </p>
          </>
        }
      />
    </LegalPage>
  );
}
