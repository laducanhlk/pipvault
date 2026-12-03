"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, ArrowDownRight, ArrowUpRight, Lock } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useLang } from "@/components/LanguageProvider";
import { Card, Label, NumberInput, Stat } from "@/components/ui";
import { fixed, nonNeg } from "@/lib/format";

export default function RiskRewardCalculator() {
  const { user } = useAuth();
  const { lang, t: tr } = useLang();
  const vi = lang === "vi";
  const isPro = user?.plan === "pro" || user?.plan === "premium";

  const [entry, setEntry] = useState("1.08500");
  const [stop, setStop] = useState("1.08300");
  const [target, setTarget] = useState("1.09000");

  // Pro: Multi-target scale-out weights (TP1 / TP2 / TP3)
  const [tp1, setTp1] = useState("1.08700");
  const [tp2, setTp2] = useState("1.08900");

  const e = nonNeg(entry);
  const s = nonNeg(stop);
  const t = nonNeg(target);
  const pricesPositive = e > 0 && s > 0 && t > 0;
  const isLong = pricesPositive && s < e && t > e;
  const isShort = pricesPositive && s > e && t < e;
  const valid = isLong || isShort;

  const riskDist = Math.abs(e - s);
  const rewardDist = Math.abs(t - e);
  const rr = valid && riskDist > 0 ? rewardDist / riskDist : 0;
  const breakeven = valid ? 1 / (1 + rr) : 0;
  const riskShare = valid && riskDist + rewardDist > 0 ? riskDist / (riskDist + rewardDist) : 0.5;
  const goodRR = rr >= 1.5;

  // Pro weighted R:R (40% TP1, 30% TP2, 30% TP3=target)
  const rr1 = valid && riskDist > 0 ? Math.abs(nonNeg(tp1) - e) / riskDist : 0;
  const rr2 = valid && riskDist > 0 ? Math.abs(nonNeg(tp2) - e) / riskDist : 0;
  const weightedRR = rr1 * 0.4 + rr2 * 0.3 + rr * 0.3;
  const weightedBreakeven = weightedRR > 0 ? 1 / (1 + weightedRR) : 0;

  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <Card className="space-y-4 lg:col-span-2">
        <div>
          <Label htmlFor="entry">{tr("entry_price")}</Label>
          <NumberInput id="entry" value={entry} onChange={setEntry} />
        </div>
        <div>
          <Label htmlFor="stop">{tr("sl_price")}</Label>
          <NumberInput id="stop" value={stop} onChange={setStop} />
        </div>
        <div>
          <Label htmlFor="target">{tr("tp_price")}</Label>
          <NumberInput id="target" value={target} onChange={setTarget} />
        </div>
        <p className="text-xs text-[var(--text-muted)]">
          {vi
            ? "Hướng lệnh được tự động nhận diện: SL dưới Entry & TP trên Entry = Mua (Long); ngược lại = Bán (Short)."
            : "Direction is detected automatically: stop below entry and target above = long; the reverse = short."}
        </p>

        <div className="border-t border-[var(--border-subtle)] pt-3.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {vi ? "Chia Đa Mục Tiêu TP (40 / 30 / 30)" : "Multi-Target Scale-Out (40 / 30 / 30)"}
            </span>
            {!isPro && (
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1 rounded-[3px] border border-[var(--accent-gold)] px-2 py-0.5 text-[10px] font-semibold uppercase text-[var(--accent-gold)] hover:bg-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)]"
              >
                <Lock size={10} /> Pro
              </Link>
            )}
          </div>
          {isPro ? (
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <Label htmlFor="tp1">TP1 (40%)</Label>
                <NumberInput id="tp1" value={tp1} onChange={setTp1} />
              </div>
              <div>
                <Label htmlFor="tp2">TP2 (30%)</Label>
                <NumberInput id="tp2" value={tp2} onChange={setTp2} />
              </div>
            </div>
          ) : (
            <p className="text-xs text-[var(--text-muted)]">
              {vi ? (
                <>
                  Mở khóa tính R:R trung bình cho TP1 / TP2 / TP3 với gói{" "}
                  <Link href="/pricing" className="text-[var(--accent-gold)] hover:underline">
                    Pro
                  </Link>
                  .
                </>
              ) : (
                <>
                  Unlock weighted TP1 / TP2 / TP3 R:R planning with{" "}
                  <Link href="/pricing" className="text-[var(--accent-gold)] hover:underline">
                    Pro
                  </Link>
                  .
                </>
              )}
            </p>
          )}
        </div>
      </Card>

      <Card className="lg:col-span-3">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {tr("trade_analysis")}
          </h2>
          {valid && (
            <span
              className={`flex items-center gap-1 rounded-[4px] border bg-[var(--bg-canvas)] px-2 py-0.5 text-xs font-medium ${
                isLong ? "border-[#089981] text-[#089981]" : "border-[#F23645] text-[#F23645]"
              }`}
            >
              {isLong ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
              {isLong ? "LONG" : "SHORT"}
            </span>
          )}
        </div>

        {!valid ? (
          <div className="mt-4 flex items-start gap-2 rounded-[4px] border border-[#F23645] bg-[var(--bg-canvas)] p-3 text-xs text-[#F23645]">
            <AlertTriangle size={15} className="mt-0.5 shrink-0" />
            {vi
              ? "Nhập mức giá dương với Stop Loss và Take Profit nằm ở hai phía đối diện so với Giá Vào Lệnh."
              : "Enter positive prices with Stop Loss and Take Profit on opposite sides of the Entry Price."}
          </div>
        ) : (
          <>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  {vi ? "Tỷ Lệ Rủi Ro : Lợi Nhuận" : "Risk : Reward"}
                </div>
                <div
                  className={`font-num mt-1 text-3xl font-bold sm:text-4xl ${
                    goodRR ? "text-[#089981]" : "text-[var(--text-primary)]"
                  }`}
                >
                  1 : {fixed(rr)}
                </div>
              </div>
              <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  {vi ? "Winrate Hòa Vốn" : "Breakeven Winrate"}
                </div>
                <div className="font-num mt-1 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                  {fixed(breakeven * 100, 1)}%
                </div>
                <div className="font-num mt-0.5 text-[11px] text-[var(--text-muted)]">= 1 ÷ (1 + R:R)</div>
              </div>
            </div>

            {isPro && (
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <Stat
                  label={vi ? "R:R Trung Bình (Chia TP)" : "Weighted Scale-Out R:R"}
                  value={`1 : ${fixed(weightedRR)}`}
                  tone="profit"
                  hint="40% TP1 · 30% TP2 · 30% TP3"
                />
                <Stat
                  label={vi ? "Winrate Hòa Vốn TB" : "Blended Breakeven"}
                  value={`${fixed(weightedBreakeven * 100, 1)}%`}
                  hint={vi ? "trên cả 3 mục tiêu TP" : "across all 3 targets"}
                />
              </div>
            )}

            <div className="mt-4">
              <div className="flex h-2 overflow-hidden rounded-[2px] bg-[var(--border-subtle)]">
                <div className="bg-[#F23645]" style={{ width: `${riskShare * 100}%` }} />
                <div className="bg-[#089981]" style={{ width: `${(1 - riskShare) * 100}%` }} />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] font-medium uppercase tracking-wider">
                <span className="text-[#F23645]">{vi ? "Rủi ro (SL)" : "Risk"}</span>
                <span className="text-[#089981]">{vi ? "Lợi nhuận (TP)" : "Reward"}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Stat
                label={vi ? "Khoảng Cách SL" : "Risk Distance"}
                value={fixed(riskDist, 5)}
                tone="risk"
                hint={`${fixed((riskDist / e) * 100)}% ${vi ? "từ Entry" : "from entry"}`}
              />
              <Stat
                label={vi ? "Khoảng Cách TP" : "Reward Distance"}
                value={fixed(rewardDist, 5)}
                tone="profit"
                hint={`${fixed((rewardDist / e) * 100)}% ${vi ? "từ Entry" : "from entry"}`}
              />
            </div>

            {!goodRR && (
              <div className="mt-3 flex items-start gap-2 rounded-[4px] border border-[#F23645] bg-[var(--bg-canvas)] px-3 py-2.5 text-xs text-[#F23645]">
                <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                {vi
                  ? `Bạn cần đạt tỷ lệ thắng trên ${fixed(breakeven * 100, 1)}% chỉ để hòa vốn ở mức R:R này.`
                  : `You need to win more than ${fixed(breakeven * 100, 1)}% of trades just to break even at this ratio.`}
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  );
}
