"use client";

import { Zap } from "lucide-react";
import type { ReactNode } from "react";
import { useLang } from "@/components/LanguageProvider";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`luxury-card rounded-md p-4 sm:p-5 ${className}`}>{children}</section>;
}

export function PageHeader({
  title,
  subtitle,
  titleVi,
  subtitleVi,
}: {
  title: string;
  subtitle: string;
  titleVi?: string;
  subtitleVi?: string;
}) {
  const { lang } = useLang();
  const displayTitle = lang === "vi" && titleVi ? titleVi : title;
  const displaySubtitle = lang === "vi" && subtitleVi ? subtitleVi : subtitle;

  return (
    <div className="mb-6 border-b border-[var(--border-subtle)] pb-5">
      <div className="mb-2 flex items-center gap-2">
        <span className="h-px w-6 bg-[var(--accent-gold)]" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold)]">
          PipVault Private Desk
        </span>
      </div>
      <h1 className="font-serif text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
        {displayTitle}
      </h1>
      <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-[var(--text-muted)]">{displaySubtitle}</p>
    </div>
  );
}

export function Label({ children, htmlFor }: { children: ReactNode; htmlFor?: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1 block text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]"
    >
      {children}
    </label>
  );
}

const inputBase =
  "luxury-input w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none";

export function NumberInput({
  id,
  value,
  onChange,
  prefix,
  suffix,
  allowNegative = false,
  placeholder = "0",
}: {
  id?: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  allowNegative?: boolean;
  placeholder?: string;
}) {
  const handleChange = (raw: string) => {
    const pattern = allowNegative ? /^-?\d*\.?\d*$/ : /^\d*\.?\d*$/;
    if (raw === "" || pattern.test(raw)) {
      onChange(raw);
    }
  };

  return (
    <div className="relative">
      {prefix && (
        <span className="font-num pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-xs text-[var(--text-muted)]">
          {prefix}
        </span>
      )}
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        placeholder={placeholder}
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        className={`font-num ${inputBase} ${prefix ? "pl-7" : "pl-2.5"} ${suffix ? "pr-12" : "pr-2.5"}`}
      />
      {suffix && (
        <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-[11px] text-[var(--text-muted)]">
          {suffix}
        </span>
      )}
    </div>
  );
}

export function Select({
  id,
  value,
  onChange,
  children,
}: {
  id?: string;
  value: string;
  onChange: (v: string) => void;
  children: ReactNode;
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`cursor-pointer ${inputBase} px-2.5`}
    >
      {children}
    </select>
  );
}

export function Stat({
  label,
  value,
  tone = "default",
  hint,
}: {
  label: string;
  value: string;
  tone?: "default" | "profit" | "risk";
  hint?: string;
}) {
  const color =
    tone === "profit"
      ? "text-[var(--accent-green)]"
      : tone === "risk"
        ? "text-[var(--accent-red)]"
        : "text-[var(--text-primary)]";
  return (
    <div className="luxury-stat rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-3">
      <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">{label}</div>
      <div className={`font-num mt-1 text-lg font-semibold leading-tight ${color}`}>{value}</div>
      {hint && <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{hint}</div>}
    </div>
  );
}

export type Preset = { label: string; labelVi: string; balance: number; risk: number };

export const PRESETS: Preset[] = [
  { label: "$1,000 Account - 1% Risk", labelVi: "TK $1,000 - Rủi ro 1%", balance: 1000, risk: 1 },
  { label: "$10,000 Prop Firm - 0.5% Risk", labelVi: "Quỹ $10,000 - Rủi ro 0.5%", balance: 10000, risk: 0.5 },
  { label: "$50,000 Funded - 1% Risk", labelVi: "Quỹ $50,000 - Rủi ro 1%", balance: 50000, risk: 1 },
];

export function PresetBar({ onSelect }: { onSelect: (p: Preset) => void }) {
  const { lang } = useLang();
  const vi = lang === "vi";
  return (
    <div className="mb-3.5 flex flex-wrap items-center gap-1.5">
      <span className="mr-1 flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
        <Zap size={12} className="text-[var(--accent-gold)]" /> {vi ? "Mẫu nhanh" : "Presets"}
      </span>
      {PRESETS.map((p) => (
        <button
          key={p.label}
          type="button"
          onClick={() => onSelect(p)}
          className="luxury-pill cursor-pointer rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 py-1 text-xs font-medium text-[var(--text-body)] hover:text-[var(--accent-gold)]"
        >
          {vi ? p.labelVi : p.label}
        </button>
      ))}
    </div>
  );
}
