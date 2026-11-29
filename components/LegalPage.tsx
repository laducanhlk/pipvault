"use client";

import type { ReactNode } from "react";
import { useLang } from "@/components/LanguageProvider";
import { Prose } from "@/components/Prose";

export default function LegalPage({
  title,
  titleVi,
  intro,
  introVi,
  updated,
  children,
}: {
  title: string;
  titleVi?: string;
  intro?: string;
  introVi?: string;
  updated?: string;
  children: ReactNode;
}) {
  const { lang } = useLang();
  const vi = lang === "vi";

  return (
    <div className="mx-auto max-w-3xl">
      <header className="border-b border-[var(--border-subtle)] pb-6">
        <h1 className="font-serif text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {vi && titleVi ? titleVi : title}
        </h1>
        {(intro || introVi) && (
          <p className="mt-2.5 text-sm text-[var(--text-muted)]">{vi && introVi ? introVi : intro}</p>
        )}
        {updated && (
          <p className="font-num mt-2.5 text-xs text-[var(--text-muted)]">
            {vi ? "Cập nhật lần cuối:" : "Last updated:"} {updated}
          </p>
        )}
      </header>
      <Prose className="mt-6">{children}</Prose>
    </div>
  );
}
