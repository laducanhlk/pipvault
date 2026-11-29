"use client";

import type { ReactNode } from "react";
import { useLang } from "@/components/LanguageProvider";

/** Renders English by default (SSR / SEO) and switches cleanly to Vietnamese when VI is selected. */
export default function BilingualBlock({ en, vi }: { en: ReactNode; vi: ReactNode }) {
  const { lang } = useLang();
  return <>{lang === "vi" ? vi : en}</>;
}
