"use client";

import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { openCookieSettings } from "@/components/CookieConsent";
import { useLang } from "@/components/LanguageProvider";

export default function Footer() {
  const { lang } = useLang();
  const vi = lang === "vi";

  const groups = [
    {
      title: vi ? "Công Cụ" : "Calculators",
      links: [
        { href: "/", label: vi ? "Tính Khối Lượng & Lot Size" : "Position Size Calculator" },
        { href: "/compounding-calculator", label: vi ? "Tính Lãi Kép (Compounding)" : "Compounding Calculator" },
        { href: "/risk-reward-calculator", label: vi ? "Công Cụ R:R & Winrate" : "Risk/Reward Tool" },
        { href: "/journal", label: vi ? "Nhật Ký Giao Dịch" : "Trade Journal" },
        { href: "/prop-tracker", label: vi ? "Theo Dõi Quỹ Prop Firm" : "Prop Firm Tracker" },
        { href: "/pricing", label: vi ? "Gói Thành Viên & Bảng Giá" : "Membership & Pricing" },
      ],
    },
    {
      title: vi ? "Kiến Thức" : "Research",
      links: [
        { href: "/guides", label: vi ? "Tất Cả Tài Liệu" : "Trading Guides" },
        { href: "/guides/one-percent-risk-rule", label: vi ? "Quy Tắc Rủi Ro 1%" : "The 1% Risk Rule" },
        { href: "/guides/xauusd-gold-pips-lot-size", label: vi ? "Tính Pip & Lot Vàng" : "Gold Pips & Lot Sizes" },
        { href: "/guides/prop-firm-drawdown-limits", label: vi ? "Quản Lý Drawdown Quỹ" : "Prop Firm Drawdown" },
      ],
    },
    {
      title: vi ? "Pháp Lý & Tin Cậy" : "Legal & Trust",
      links: [
        { href: "/about", label: vi ? "Về PipVault" : "About PipVault" },
        { href: "/contact", label: vi ? "Liên Hệ" : "Contact" },
        { href: "/privacy-policy", label: vi ? "Chính Sách Bảo Mật" : "Privacy Policy" },
        { href: "/terms", label: vi ? "Điều Khoản Dịch Vụ" : "Terms of Service" },
        { href: "/cookie-policy", label: vi ? "Chính Sách Cookie" : "Cookie Policy" },
        { href: "/disclaimer", label: vi ? "Miễn Trừ Trách Nhiệm" : "Risk Disclaimer" },
      ],
    },
  ];

  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-panel)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-5">
        <div className="md:col-span-2">
          <BrandLogo />
          <p className="mt-3 max-w-sm text-xs leading-relaxed text-[var(--text-muted)]">
            {vi
              ? "Bộ công cụ quản lý vốn chuẩn tổ chức cho trader Forex, Vàng và Crypto. Mọi phép tính đều chạy bảo mật ngay trên trình duyệt của bạn."
              : "Private-desk risk management calculators and quantitative guides for disciplined forex, gold, and digital asset traders. All calculations run locally in your browser."}
          </p>
          <button
            type="button"
            onClick={openCookieSettings}
            className="mt-3 cursor-pointer text-xs font-medium text-[var(--accent-gold)] hover:underline"
          >
            {vi ? "Cài Đặt Cookie" : "Cookie Settings"}
          </button>
        </div>
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              {g.title}
            </h3>
            <ul className="mt-3 space-y-1.5">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <p className="mx-auto max-w-6xl px-4 py-4 text-[11px] leading-relaxed text-[var(--text-muted)] sm:px-6">
          <strong className="text-[var(--text-secondary)]">{vi ? "Cảnh báo rủi ro:" : "Risk warning:"}</strong>{" "}
          {vi
            ? "Giao dịch Forex, Vàng, CFD và tiền mã hóa có đòn bẩy mang rủi ro thua lỗ cao. PipVault chỉ cung cấp công cụ tính toán toán học phục vụ giáo dục, không phải lời khuyên đầu tư. Xem "
            : "Trading forex, gold, CFDs and cryptocurrencies on margin carries a high level of risk and may not be suitable for all investors. PipVault provides mathematical calculation tools for educational purposes only and does not provide financial, investment or trading advice. See our "}
          <Link href="/disclaimer" className="text-[var(--text-secondary)] underline hover:text-[var(--text-primary)]">
            {vi ? "tuyên bố miễn trừ đầy đủ" : "full disclaimer"}
          </Link>
          . © 2026 PipVault.
        </p>
      </div>
    </footer>
  );
}
