"use client";

import { ChevronDown } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

export type FaqItem = { q: string; a: string };

export default function Faq({
  items,
  itemsVi,
  title = "Frequently Asked Questions",
  titleVi = "Câu Hỏi Thường Gặp",
}: {
  items: FaqItem[];
  itemsVi?: FaqItem[];
  title?: string;
  titleVi?: string;
}) {
  const { lang } = useLang();
  const activeItems = lang === "vi" && itemsVi ? itemsVi : items;
  const activeTitle = lang === "vi" ? titleVi : title;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };

  return (
    <section className="mt-14" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="font-serif mb-4 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
        {activeTitle}
      </h2>
      <div className="divide-y divide-[var(--border-subtle)] overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
        {activeItems.map((item, i) => (
          <details key={item.q} className="group" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown
                size={16}
                className="shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-open:rotate-180 group-open:text-[var(--accent-gold)]"
              />
            </summary>
            <p className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {item.a}
            </p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
