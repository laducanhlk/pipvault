"use client";

import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import PositionSizeCalculator from "@/components/PositionSizeCalculator";
import AdSlot from "@/components/AdSlot";
import { useLang } from "@/components/LanguageProvider";
import { Card, PageHeader } from "@/components/ui";
import { PAIR_CALCULATORS, type PairCalculatorSpec } from "@/content/calculators";

export default function PairCalculatorView({ spec }: { spec: PairCalculatorSpec }) {
  const { lang } = useLang();
  const vi = lang === "vi";

  return (
    <>
      <PageHeader
        title={spec.title}
        titleVi={spec.titleVi}
        subtitle={spec.subtitle}
        subtitleVi={spec.subtitleVi}
      />

      <PositionSizeCalculator
        defaultInstrument={spec.instrumentId}
        defaultStopLoss={spec.defaultStopLoss}
      />

      <AdSlot slot="5566778899" />

      {/* Pair Contract Specifications & Worked Example */}
      <div className="mt-8 grid gap-5 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <h2 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
            {vi ? `Quy Chuẩn Hợp Đồng ${spec.symbol}` : `${spec.symbol} Contract Specifications`}
          </h2>
          <dl className="mt-4 divide-y divide-[var(--border-subtle)] text-xs sm:text-sm">
            {[
              { k: vi ? "Kích thước 1 Lot chuẩn" : "Standard Lot Size", v: spec.contractSize },
              { k: vi ? "Quy ước 1 Pip / Point" : "Pip / Point Definition", v: spec.pipDefinition },
              { k: vi ? "Giá trị 1 Pip (1.00 lot)" : "Pip Value (1.00 lot)", v: spec.pipValuePerLot },
              { k: vi ? "Biên độ trung bình ngày" : "Typical Daily Range", v: spec.typicalDailyRange },
              { k: vi ? "Khung giờ thanh khoản tốt nhất" : "Peak Liquidity Window", v: vi ? spec.bestSessionVi : spec.bestSession },
            ].map((row) => (
              <div key={row.k} className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center">
                <dt className="text-[var(--text-muted)]">{row.k}</dt>
                <dd className="font-num font-semibold text-[var(--text-primary)]">{row.v}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card className="flex flex-col justify-between lg:col-span-2">
          <div>
            <h2 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
              {vi ? `Ví Dụ Tính Lot ${spec.symbol}` : `${spec.symbol} Worked Example`}
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-body)] sm:text-sm">
              {vi ? spec.workedExampleVi : spec.workedExample}
            </p>
          </div>
          <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
            >
              <BookOpen size={13} />
              {vi ? "Đọc thêm 9 bài hướng dẫn quản lý vốn" : "Read 9 quantitative risk-management guides"}
              <ArrowRight size={12} />
            </Link>
          </div>
        </Card>
      </div>

      {/* Pair-Specific FAQ */}
      <Card className="mt-6">
        <h2 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
          {vi ? `Câu Hỏi Thường Gặp Về ${spec.symbol}` : `${spec.symbol} Lot Size FAQ`}
        </h2>
        <div className="mt-4 space-y-4">
          {spec.faqs.map((f) => (
            <div key={f.q} className="border-b border-[var(--border-subtle)] pb-3.5 last:border-b-0 last:pb-0">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">{vi ? f.qVi : f.q}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-body)] sm:text-[13px]">{vi ? f.aVi : f.a}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Cross-links to all 10 Pair Calculators for SEO crawlability */}
      <section className="mt-8 border-t border-[var(--border-subtle)] pt-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {vi ? "Công Cụ Tính Lot Cho Các Cặp Phổ Biến Khác" : "Position Size Calculators by Instrument"}
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {PAIR_CALCULATORS.map((p) => (
            <Link
              key={p.slug}
              href={`/calculators/${p.slug}`}
              className={`luxury-pill rounded-[4px] border px-3 py-1.5 text-xs font-medium ${
                p.slug === spec.slug
                  ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-body)] hover:text-[var(--accent-gold)]"
              }`}
            >
              {p.symbol}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
