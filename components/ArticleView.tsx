"use client";

import Link from "next/link";
import { ArrowLeft, Calculator, Clock } from "lucide-react";
import { ARTICLES, getArticle } from "@/content/articles";
import { useLang } from "@/components/LanguageProvider";
import { Prose } from "@/components/Prose";

const fmtDate = (iso: string, lang: "en" | "vi") =>
  new Date(iso).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export default function ArticleView({ slug }: { slug: string }) {
  const { lang } = useLang();
  const isVi = lang === "vi";
  const article = getArticle(slug);
  if (!article) return null;

  const { Body } = article;
  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/guides" className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]">
        <ArrowLeft size={13} /> {isVi ? "Tất cả bài viết" : "All guides"}
      </Link>

      <header className="mt-5 border-b border-[var(--border-subtle)] pb-6">
        <span className="rounded-[4px] border border-[var(--accent-gold)]/40 bg-[var(--bg-panel)] px-2 py-0.5 text-xs font-medium text-[var(--accent-gold)]">
          {isVi ? article.categoryVi : article.category}
        </span>
        <h1 className="font-serif mt-3.5 text-2xl font-semibold leading-tight tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {isVi ? article.titleVi : article.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
          <span>{isVi ? "Biên soạn bởi PipVault Research Desk" : "By PipVault Editorial Team"}</span>
          <time dateTime={article.published}>{fmtDate(article.published, lang)}</time>
          <span className="font-num flex items-center gap-1">
            <Clock size={12} /> {article.readingMinutes} {isVi ? "phút đọc" : "min read"}
          </span>
        </div>
      </header>

      <Prose className="mt-7">
        <Body />
      </Prose>

      <aside className="mt-10 flex flex-col items-start gap-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            {isVi ? "Áp dụng ngay vào lệnh của bạn" : "Put this into practice"}
          </div>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {isVi
              ? "Tính toán tức thì — miễn phí, bảo mật, không cần đăng ký."
              : "Run your own numbers instantly — free, private, no sign-up."}
          </p>
        </div>
        <Link
          href={article.tool.href}
          className="luxury-btn-gold inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
        >
          <Calculator size={14} /> {isVi ? `Mở ${article.tool.labelVi}` : `Open ${article.tool.label}`}
        </Link>
      </aside>

      <p className="mt-6 text-xs leading-relaxed text-[var(--text-muted)]">
        {isVi
          ? "Bài viết này chỉ nhằm mục đích giáo dục và không phải lời khuyên đầu tư tài chính. Giao dịch ký quỹ có rủi ro thua lỗ cao. Xem "
          : "This article is for educational purposes only and does not constitute financial, investment or trading advice. Trading leveraged products carries a high risk of loss. See our "}
        <Link href="/disclaimer" className="text-[var(--text-secondary)] underline hover:text-[var(--text-primary)]">
          {isVi ? "tuyên bố miễn trừ trách nhiệm" : "disclaimer"}
        </Link>
        .
      </p>

      <section className="mt-10 border-t border-[var(--border-subtle)] pt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {isVi ? "Bài viết liên quan" : "Related guides"}
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/guides/${r.slug}`}
              className="luxury-card luxury-card-hover group block rounded-md p-3.5"
            >
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-gold)]">
                {isVi ? r.categoryVi : r.category} · {r.readingMinutes} {isVi ? "phút" : "min"}
              </span>
              <div className="mt-1 text-sm font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-gold)]">
                {isVi ? r.titleVi : r.title}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
