"use client";

import Link from "next/link";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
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

  return (
    <>
      <PageHeader
        title="Research & Trading Guides"
        titleVi="Kiến Thức & Tài Liệu Quản Lý Vốn"
        subtitle="Institutional risk-management briefings and visual math references. Every guide pairs quantitative proof with an interactive calculator."
        subtitleVi="Tài liệu chuyên sâu về quản lý rủi ro, tính lot và vượt quỹ Prop Firm. Mỗi bài viết đều đi kèm sơ đồ minh họa và công cụ thực hành."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {ARTICLES.map((a) => (
          <article
            key={a.slug}
            className="luxury-card group relative flex flex-col overflow-hidden rounded-md hover:border-[var(--accent-gold)]"
          >
            <div className="luxury-shimmer-line h-[2px] w-full" />
            <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              <GuideCardArt slug={a.slug} />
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
              <h2 className="font-serif mt-3 text-lg font-semibold leading-snug text-[var(--text-primary)]">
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
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
