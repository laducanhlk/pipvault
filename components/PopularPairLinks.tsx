"use client";

import Link from "next/link";
import { PAIR_CALCULATORS } from "@/content/calculators";
import { useLang } from "@/components/LanguageProvider";

export default function PopularPairLinks() {
  const { lang } = useLang();
  const vi = lang === "vi";

  return (
    <section className="mt-6 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {vi ? "Tính Nhanh Theo Từng Cặp Tiền, Vàng & Chỉ Số" : "Dedicated Calculators by Pair, Gold & Index"}
        </h2>
        <span className="text-[11px] text-[var(--text-muted)]">
          {vi ? "10 công cụ quy chuẩn sẵn" : "10 pre-configured specs"}
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {PAIR_CALCULATORS.map((p) => (
          <Link
            key={p.slug}
            href={`/calculators/${p.slug}`}
            className="luxury-pill rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-body)] hover:text-[var(--accent-gold)]"
          >
            {p.symbol}
          </Link>
        ))}
      </div>
    </section>
  );
}
