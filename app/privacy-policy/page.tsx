import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import BilingualBlock from "@/components/BilingualBlock";
import { LAST_UPDATED, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy – Cookies, Google Analytics & AdSense",
  description:
    "PipVault's GDPR and CCPA privacy policy: what data we collect, how we use cookies, Google Analytics and Google AdSense (including the DoubleClick cookie), and your privacy rights.",
  alternates: { canonical: "/privacy-policy" },
};

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      titleVi="Chính Sách Bảo Mật"
      intro="This policy explains what information PipVault collects, how it is used, and the choices and rights you have."
      introVi="Chính sách này giải thích rõ những thông tin PipVault thu thập, cách sử dụng và các quyền riêng tư của bạn (chuẩn GDPR/CCPA)."
      updated={LAST_UPDATED}
    >
      <BilingualBlock
        vi={
          <>
            <h2 className="!mt-0">1. Dữ Liệu Tính Toán Nằm Hoàn Toàn Trên Thiết Bị Của Bạn</h2>
            <p>
              Mọi công cụ tính toán cơ bản trên PipVault chạy trực tiếp trong trình duyệt. Số dư, % rủi ro và Stop Loss
              bạn nhập <strong>không bị gửi đi hay lưu trên máy chủ</strong> (trừ khi bạn chủ động đăng nhập Google và
              đồng bộ Nhật Ký lên Cloud).
            </p>
            <h2>2. Google Analytics &amp; Google AdSense (DoubleClick DART Cookie)</h2>
            <p>
              Chúng tôi sử dụng Google Analytics để thống kê lưu lượng truy cập ẩn danh và Google AdSense để hiển thị
              quảng cáo trên gói Standard miễn phí. Google và đối tác có thể dùng cookie quảng cáo (bao gồm{" "}
              <strong>DoubleClick DART cookie</strong>) để hiển thị quảng cáo phù hợp. Bạn có thể tắt quảng cáo cá nhân
              hóa tại{" "}
              <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
                Google Ads Settings
              </a>
              .
            </p>
            <h2>3. Dữ Liệu Tài Khoản &amp; Hạ Tầng Đám Mây</h2>
            <p>
              Nếu bạn chủ động đăng nhập bằng Google OAuth, chúng tôi chỉ tiếp nhận tên hiển thị, địa chỉ email và ảnh
              đại diện cơ bản để nhận diện tài khoản và trạng thái gói thành viên. Khi bạn sử dụng tính năng đồng bộ đám
              mây (gói Pro/Premium), dữ liệu Nhật Ký Giao Dịch được lưu trữ an toàn trên hạ tầng đám mây quốc tế
              (Vercel &amp; Supabase) có mã hóa kết nối TLS và cơ chế bảo vệ quyền truy cập theo từng tài khoản.
            </p>
            <h2>4. Quyền Của Bạn Theo Nghị Định 13/2023/NĐ-CP (Việt Nam), GDPR &amp; CCPA</h2>
            <p>
              Tuân thủ Nghị định 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân tại Việt Nam cũng như GDPR/CCPA quốc tế, việc
              thu thập dữ liệu tài khoản và cookie không thiết yếu chỉ diễn ra khi có sự đồng ý của bạn. Bạn có toàn
              quyền:
            </p>
            <ul>
              <li>Yêu cầu xem, trích xuất hoặc chỉnh sửa dữ liệu cá nhân gắn với email của mình.</li>
              <li>Rút lại sự đồng ý cookie bất cứ lúc nào ngay trên trình duyệt.</li>
              <li>
                <strong>Yêu cầu xóa vĩnh viễn tài khoản và toàn bộ dữ liệu Nhật Ký Cloud trong vòng 72 giờ</strong> bằng
                cách gửi email tới <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> với tiêu đề{" "}
                <em>&ldquo;Yêu cầu xóa dữ liệu / Data Deletion Request&rdquo;</em>.
              </li>
            </ul>
            <p>
              Xem thêm <Link href="/cookie-policy">Chính Sách Cookie</Link>.
            </p>
          </>
        }
        en={
          <>
            <h2 className="!mt-0">1. Who We Are</h2>
      <p>
        PipVault (&ldquo;PipVault&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) operates the website pipvault.online (the
        &ldquo;Site&rdquo;), which provides free trading risk calculators and educational content. For the purposes of
        the EU and UK General Data Protection Regulation (GDPR), PipVault is the data controller for personal data
        processed through the Site. You can contact us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      <h2>2. Calculator Data Stays on Your Device</h2>
      <p>
        All PipVault calculators run entirely within your web browser. The account balances, risk percentages, prices,
        stop loss values and results you enter or generate are <strong>never transmitted to, processed on, or stored on
        our servers</strong>. We do not require registration and do not create user accounts.
      </p>

      <h2>3. Information We Collect</h2>
      <h3>a) Information collected automatically</h3>
      <p>
        When you visit the Site, we and our third-party partners may automatically collect technical information such
        as your IP address, browser type and version, device type, operating system, referring URL, pages viewed, time
        spent on pages and approximate geographic location (derived from your IP address). This information is
        collected through cookies and similar technologies described below.
      </p>
      <h3>b) Information you provide</h3>
      <p>
        If you contact us by email, including via our <Link href="/contact">contact form</Link> (which opens your own
        email application), we receive your name, email address and the content of your message. We use this only to
        respond to you and retain it no longer than necessary for that purpose.
      </p>

      <h2>4. Cookies and Similar Technologies</h2>
      <p>
        Cookies are small text files stored on your device. We use the following categories:
      </p>
      <ul>
        <li>
          <strong>Strictly necessary cookies</strong> — required for the Site to function and to remember your cookie
          consent choices.
        </li>
        <li>
          <strong>Analytics cookies</strong> — help us understand how visitors use the Site so we can improve it (see
          Google Analytics below).
        </li>
        <li>
          <strong>Advertising cookies</strong> — set by Google and its partners to serve, measure and personalise
          advertisements (see Google AdSense below).
        </li>
      </ul>
      <p>
        <strong>Third-party cookies:</strong> Some cookies are placed by third parties, including Google, when you visit
        the Site. These third parties may use cookies, web beacons and similar technologies to collect information
        about your visits to this and other websites. Their use of this information is governed by their own privacy
        policies.
      </p>

      <h2>5. Google Analytics</h2>
      <p>
        We use Google Analytics, a web analytics service provided by Google LLC (&ldquo;Google&rdquo;), to collect
        aggregated statistics about Site usage, such as the number of visitors, the pages they view and how they arrived
        at the Site. Google Analytics uses cookies (such as <code>_ga</code>) and may process your IP address, which we
        configure to be handled in accordance with Google&rsquo;s data protection terms. Learn more at{" "}
        {ext("https://policies.google.com/technologies/partner-sites", "How Google uses information from sites that use its services")}
        . You can opt out by installing the{" "}
        {ext("https://tools.google.com/dlpage/gaoptout", "Google Analytics Opt-out Browser Add-on")}.
      </p>

      <h2>6. Google AdSense and the DoubleClick Cookie</h2>
      <p>
        We use Google AdSense to display advertisements on the Site. As a third-party vendor, Google uses cookies to
        serve ads on the Site.
      </p>
      <ul>
        <li>
          Google&rsquo;s use of advertising cookies, including the <strong>DoubleClick DART cookie</strong>, enables it
          and its partners to serve ads to you based on your visits to this Site and/or other sites on the Internet.
        </li>
        <li>
          Third-party vendors and ad networks, including Google, may use cookies, web beacons and similar technologies to
          measure ad performance and to personalise the ads you see.
        </li>
        <li>
          You may opt out of personalised advertising by visiting Google&rsquo;s{" "}
          {ext("https://adssettings.google.com", "Ads Settings")}. You can also opt out of third-party vendors&rsquo; use
          of cookies for personalised advertising by visiting{" "}
          {ext("https://www.aboutads.info/choices/", "www.aboutads.info/choices")} or, in the EU/UK,{" "}
          {ext("https://www.youronlinechoices.eu/", "www.youronlinechoices.eu")}.
        </li>
      </ul>
      <p>
        For more information, see Google&rsquo;s {ext("https://policies.google.com/technologies/ads", "Advertising policies")}{" "}
        and {ext("https://policies.google.com/privacy", "Privacy Policy")}.
      </p>

      <h2>7. Consent (EEA, UK and Switzerland)</h2>
      <p>
        If you are located in the European Economic Area, the United Kingdom or Switzerland, we will ask for your consent
        through a consent management banner before setting non-essential analytics or advertising cookies. You may
        withdraw or change your consent at any time through the cookie settings link on the Site. If you decline,
        Google may still serve non-personalised ads, which use cookies only for purposes such as frequency capping,
        aggregated reporting and fraud prevention.
      </p>

      <h2>8. How We Use Information and Legal Bases</h2>
      <ul>
        <li>To operate, maintain and secure the Site (legitimate interests).</li>
        <li>To analyse usage and improve our tools and content (consent, where required).</li>
        <li>To display and measure advertising that funds the free service (consent, where required).</li>
        <li>To respond to your enquiries (legitimate interests or steps prior to a contract).</li>
        <li>To comply with legal obligations (legal obligation).</li>
      </ul>
      <p>We do not sell your personal information for money, and we do not use calculator inputs for any purpose.</p>

      <h2>9. Your Rights Under the GDPR</h2>
      <p>If you are in the EEA or UK, you have the right to:</p>
      <ul>
        <li>access the personal data we hold about you;</li>
        <li>request rectification or erasure of your personal data;</li>
        <li>restrict or object to processing, including processing based on legitimate interests;</li>
        <li>data portability;</li>
        <li>withdraw consent at any time, without affecting the lawfulness of prior processing; and</li>
        <li>lodge a complaint with your local data protection supervisory authority.</li>
      </ul>

      <h2>10. Your Rights Under the CCPA/CPRA (California Residents)</h2>
      <p>If you are a California resident, you have the right to:</p>
      <ul>
        <li>know what categories of personal information are collected, used, disclosed and shared;</li>
        <li>request deletion or correction of your personal information;</li>
        <li>
          opt out of the &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of personal information. The use of advertising
          cookies for cross-context behavioural advertising may be considered &ldquo;sharing&rdquo; under California
          law; you can opt out using the options in Section 6 or by enabling the Global Privacy Control (GPC) signal in
          your browser, which we honour; and
        </li>
        <li>not be discriminated against for exercising your privacy rights.</li>
      </ul>
      <p>
        Categories of personal information collected in the past 12 months: identifiers (such as IP address and cookie
        IDs) and internet or network activity information. Sources: your device and browser. Recipients: analytics and
        advertising providers described above.
      </p>
      <p>
        To exercise any of these rights, email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with the subject
        &ldquo;Privacy Request&rdquo;. We will respond within the timeframes required by applicable law and may need to
        verify your identity.
      </p>

      <h2>11. Vietnam Personal Data Protection (Decree 13/2023/ND-CP) &amp; 72-Hour Deletion</h2>
      <p>
        For users in Vietnam, we handle personal data in accordance with Decree 13/2023/ND-CP on Personal Data
        Protection. Optional account sign-in (Google OAuth) and cloud journal sync (hosted on Vercel and Supabase with
        TLS encryption and per-user access controls) are processed only upon your explicit action and consent. You may
        request full permanent deletion of your account record and any cloud-synced journal entries at any time by
        emailing <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with the subject &ldquo;Data Deletion
        Request&rdquo;; verified requests are fulfilled within <strong>72 hours</strong>.
      </p>

      <h2>12. Data Retention</h2>
      <p>
        Analytics data is retained in aggregated form for up to 14 months. Email correspondence is retained only for as
        long as needed to resolve your enquiry. Cookie lifetimes vary; you can delete cookies at any time through your
        browser settings.
      </p>

      <h2>12. International Transfers</h2>
      <p>
        Our service providers, including Google, may process data in countries outside your own, including the United
        States. Where required, such transfers are protected by appropriate safeguards such as the European
        Commission&rsquo;s Standard Contractual Clauses or the EU–US Data Privacy Framework.
      </p>

      <h2>13. Children&rsquo;s Privacy</h2>
      <p>
        The Site is intended for adults and is not directed at children under 16. We do not knowingly collect personal
        information from children.
      </p>

      <h2>14. Managing Cookies in Your Browser</h2>
      <p>
        Most browsers let you block or delete cookies through their settings. Blocking cookies will not affect the
        calculators, which work without them, but may affect the relevance of ads you see.
      </p>

      <h2>15. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. The &ldquo;Last updated&rdquo; date at the top of this page
        indicates when it was last revised. Material changes will be highlighted on the Site.
      </p>

      <h2>16. Contact</h2>
      <p>
        For any questions about this policy or our data practices, contact{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
          </>
        }
      />
    </LegalPage>
  );
}
