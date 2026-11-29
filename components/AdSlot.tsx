"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { useLang } from "@/components/LanguageProvider";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Policy-compliant Google AdSense slot.
 * - Automatically hidden for Pro and Premium subscribers (ad-free benefit).
 * - Fixed minimum height prevents Cumulative Layout Shift (CLS).
 * - Clearly labeled "Advertisement" per Google AdSense guidelines.
 */
export default function AdSlot({ slot = "0000000000", className = "" }: { slot?: string; className?: string }) {
  const { user } = useAuth();
  const { lang } = useLang();
  const vi = lang === "vi";
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-5949777351116649";
  const isPaid = user?.plan === "pro" || user?.plan === "premium";

  useEffect(() => {
    if (!client || isPaid) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not yet loaded or blocked
    }
  }, [client, isPaid]);

  if (isPaid) return null;

  return (
    <aside
      aria-label="Advertisement"
      className={`my-6 flex min-h-[96px] flex-col items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 py-3 text-center ${className}`}
    >
      <div className="mb-1 flex w-full items-center justify-between text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
        <span>{vi ? "Quảng cáo" : "Advertisement"}</span>
        <Link href="/pricing" className="text-[var(--accent-gold)] hover:underline">
          {vi ? "Bỏ quảng cáo với gói Pro" : "Remove ads with Pro"}
        </Link>
      </div>
      {client ? (
        <ins
          className="adsbygoogle block w-full"
          style={{ display: "block" }}
          data-ad-client={client}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div className="flex h-14 w-full items-center justify-center rounded-[4px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs text-[var(--text-muted)]">
          AdSense Unit Ready · Set <code className="mx-1 font-mono text-[11px]">NEXT_PUBLIC_ADSENSE_CLIENT</code> after
          approval
        </div>
      )}
    </aside>
  );
}
