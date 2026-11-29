"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Shield } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

const CONSENT_KEY = "pipvault_cookie_consent_v1";

export function openCookieSettings() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("pipvault:open-cookie-consent"));
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const { lang } = useLang();
  const vi = lang === "vi";

  useEffect(() => {
    const saved = localStorage.getItem(CONSENT_KEY);
    if (!saved) setVisible(true);

    const onReopen = () => setVisible(true);
    window.addEventListener("pipvault:open-cookie-consent", onReopen);
    return () => window.removeEventListener("pipvault:open-cookie-consent", onReopen);
  }, []);

  const choose = (choice: "all" | "essential") => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, updatedAt: new Date().toISOString() }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 py-3.5 sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          <Shield size={16} className="mt-0.5 shrink-0 text-[var(--accent-gold)]" />
          <p>
            {vi
              ? "PipVault sử dụng cookie cho tùy chọn giao diện, Google Analytics và Google AdSense. Số liệu tính toán của bạn không bao giờ rời khỏi thiết bị. Xem "
              : "PipVault uses cookies for essential site preferences, Google Analytics, and Google AdSense advertising. Your calculator inputs never leave your device. Read our "}
            <Link href="/privacy-policy" className="font-medium text-[var(--accent-gold)] hover:underline">
              {vi ? "Chính Sách Bảo Mật" : "Privacy Policy"}
            </Link>{" "}
            {vi ? "và " : "and "}
            <Link href="/cookie-policy" className="font-medium text-[var(--accent-gold)] hover:underline">
              {vi ? "Chính Sách Cookie" : "Cookie Policy"}
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => choose("essential")}
            className="cursor-pointer rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-body)] hover:border-[var(--border-strong)]"
          >
            {vi ? "Chỉ Thiết Yếu" : "Essential Only"}
          </button>
          <button
            type="button"
            onClick={() => choose("all")}
            className="cursor-pointer rounded-[4px] bg-[var(--accent-gold)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
          >
            {vi ? "Chấp Nhận Tất Cả" : "Accept All"}
          </button>
        </div>
      </div>
    </div>
  );
}
