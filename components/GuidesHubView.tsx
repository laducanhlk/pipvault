"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Clock, Search, Sparkles } from "lucide-react";
import { ARTICLES } from "@/content/articles";
import { GuideCardArt } from "@/components/GuideVisuals";
import { useLang } from "@/components/LanguageProvider";
import { PageHeader } from "@/components/ui";

const fmtDate = (iso: string, lang: "en" | "vi") =>
  new Date(iso).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export default function GuidesHubView() {
  const { lang } = useLang();
  const isVi = lang === "vi";
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const a of ARTICLES) {
      if (!map.has(a.category)) map.set(a.category, a.categoryVi);
    }
    return Array.from(map.entries()).map(([en, vi]) => ({ en, vi }));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (selectedCat !== "all" && a.category !== selectedCat) return false;
      if (!q) return true;
      const hay = `${a.title} ${a.titleVi} ${a.description} ${a.descriptionVi} ${a.category} ${a.categoryVi}`.toLowerCase();
      return hay.includes(q);
    });
  }, [selectedCat, query]);

  return (
    <>
      <PageHeader
        title="Research & Trading Guides"
        titleVi="Blog Kiến Thức & Tài Liệu Giao Dịch"
        subtitle="Institutional risk-management briefings, session playbooks, and quantitative math references. Every article pairs proof with an interactive tool."
        subtitleVi="Thư viện bài viết chuyên sâu về quản lý vốn, tính lot Vàng, giờ phiên giao dịch, tâm lý và vượt quỹ Prop Firm — đi kèm công cụ thực hành trực tiếp."
      />

      {/* Search & Category Filter Bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCat("all")}
            className={`luxury-pill cursor-pointer rounded-[4px] border px-2.5 py-1 text-xs font-medium ${
              selectedCat === "all"
                ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
            }`}
          >
            {isVi ? `Tất cả (${ARTICLES.length})` : `All (${ARTICLES.length})`}
          </button>
          {categories.map((c) => {
            const active = selectedCat === c.en;
            return (
              <button
                key={c.en}
                type="button"
                onClick={() => setSelectedCat(c.en)}
                className={`luxury-pill cursor-pointer rounded-[4px] border px-2.5 py-1 text-xs font-medium ${
                  active
                    ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
                }`}
              >
                {isVi ? c.vi : c.en}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            size={14}
            className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isVi ? "Tìm bài viết (XAU, FTMO, R:R...)" : "Search guides (XAU, FTMO, R:R...)"}
            aria-label={isVi ? "Tìm bài viết" : "Search guides"}
            className="luxury-input w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] py-1.5 pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="luxury-card flex flex-col items-center justify-center rounded-md py-12 text-center">
          <BookOpen size={24} className="text-[var(--accent-gold)]" />
          <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
            {isVi ? "Không tìm thấy bài viết phù hợp" : "No matching guides found"}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCat("all");
              setQuery("");
            }}
            className="luxury-pill mt-3 cursor-pointer rounded-[4px] border border-[var(--accent-gold)] px-3 py-1 text-xs font-medium text-[var(--accent-gold)]"
          >
            {isVi ? "Xem toàn bộ bài viết" : "Reset filters"}
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <article
              key={a.slug}
              className="luxury-card luxury-card-hover group relative flex flex-col overflow-hidden rounded-md"
            >
              <div className="luxury-shimmer-line h-[2px] w-full" />
              <div className="overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                  <GuideCardArt slug={a.slug} />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--accent-gold)]/40 bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-gold)]">
                    <Sparkles size={10} className="luxury-sparkle" />
                    {isVi ? a.categoryVi : a.category}
                  </span>
                  <span className="font-num flex items-center gap-1">
                    <Clock size={12} /> {a.readingMinutes} {isVi ? "phút đọc" : "min read"}
                  </span>
                </div>
                <h2 className="font-serif mt-3 text-base font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-gold)] sm:text-[17px]">
                  <Link href={`/guides/${a.slug}`} className="after:absolute after:inset-0">
                    {isVi ? a.titleVi : a.title}
                  </Link>
                </h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                  {isVi ? a.descriptionVi : a.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
                  <time dateTime={a.published}>{fmtDate(a.published, lang)}</time>
                  <span className="flex items-center gap-1 font-medium text-[var(--accent-gold)]">
                    {isVi ? "Đọc bài viết" : "Read briefing"}{" "}
                    <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
