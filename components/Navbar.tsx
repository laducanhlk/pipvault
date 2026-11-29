"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Crown, LogOut, Menu, Moon, Sun, User, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { useTheme } from "@/components/ThemeProvider";
import { useLang, type DictKey } from "@/components/LanguageProvider";
import { useAuth } from "@/components/AuthProvider";

const links: { href: string; key: DictKey }[] = [
  { href: "/", key: "nav_position" },
  { href: "/compounding-calculator", key: "nav_compounding" },
  { href: "/risk-reward-calculator", key: "nav_rr" },
  { href: "/journal", key: "nav_journal" },
  { href: "/prop-tracker", key: "nav_prop" },
  { href: "/guides", key: "nav_guides" },
  { href: "/pricing", key: "nav_pricing" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLang();
  const { user, logout } = useAuth();

  const linkClass = (href: string) => {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return `cursor-pointer rounded-[4px] px-2.5 py-1.5 text-[13px] font-medium ${
      active
        ? "border border-[var(--accent-gold)]/50 bg-[var(--bg-elevated)] text-[var(--accent-gold)]"
        : "border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
    }`;
  };

  const planBadgeClass =
    user?.plan === "premium"
      ? "border-[var(--accent-gold)] text-[var(--accent-gold)]"
      : user?.plan === "pro"
        ? "border-[var(--accent-green)] text-[var(--accent-green)]"
        : "border-[var(--border-subtle)] text-[var(--text-muted)]";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-panel)]/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <BrandLogo />

        <div className="hidden items-center gap-0.5 xl:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {t(l.key)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {/* Language Switcher EN / VI */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === "en" ? "Chuyển sang Tiếng Việt" : "Switch to English"}
            title={lang === "en" ? "Chuyển sang Tiếng Việt" : "Switch to English"}
            className="font-num flex h-8 cursor-pointer items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 text-[11px] font-semibold text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
          >
            {lang === "en" ? "EN" : "VI"}
          </button>

          {/* Theme Switcher Dark / Light */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((m) => !m)}
                className="flex cursor-pointer items-center gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-[3px] bg-[var(--accent-gold)] text-[10px] font-bold text-[var(--accent-gold-ink)]">
                  {user.avatarInitials}
                </span>
                <span className="hidden max-w-[96px] truncate sm:inline">{user.name}</span>
                <span className={`font-num rounded-[3px] border px-1.5 py-0.5 text-[10px] uppercase ${planBadgeClass}`}>
                  {user.plan}
                </span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-1.5 w-56 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-1.5">
                  <div className="border-b border-[var(--border-subtle)] px-2.5 py-2">
                    <div className="truncate text-xs font-semibold text-[var(--text-primary)]">{user.name}</div>
                    <div className="truncate text-[11px] text-[var(--text-muted)]">{user.email}</div>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-[4px] px-2.5 py-1.5 text-xs text-[var(--text-body)] hover:bg-[var(--bg-elevated)]"
                  >
                    <User size={13} className="text-[var(--accent-gold)]" /> {t("profile_billing")}
                  </Link>
                  <Link
                    href="/pricing"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 rounded-[4px] px-2.5 py-1.5 text-xs text-[var(--text-body)] hover:bg-[var(--bg-elevated)]"
                  >
                    <Crown size={13} className="text-[var(--accent-gold)]" /> {t("manage_plan")} ({user.plan.toUpperCase()})
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMenuOpen(false);
                    }}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-[4px] px-2.5 py-1.5 text-left text-xs text-[var(--accent-red)] hover:bg-[var(--bg-elevated)]"
                  >
                    <LogOut size={13} /> {t("sign_out")}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Link
                href="/login"
                className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-body)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
              >
                {t("sign_in")}
              </Link>
              <Link
                href="/register"
                className="rounded-[4px] bg-[var(--accent-gold)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
              >
                {t("register")}
              </Link>
            </div>
          )}

          <button
            type="button"
            className="cursor-pointer rounded-[4px] border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] xl:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 border-t border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 py-2.5 xl:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)} onClick={() => setOpen(false)}>
              {t(l.key)}
            </Link>
          ))}
          {!user && (
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-2.5 sm:hidden">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-1.5 text-xs font-medium text-[var(--text-body)]"
              >
                <User size={13} /> {t("sign_in")}
              </Link>
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center rounded-[4px] bg-[var(--accent-gold)] py-1.5 text-xs font-semibold text-[var(--accent-gold-ink)]"
              >
                {t("register")}
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
