"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Download, Lock } from "lucide-react";
import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useAuth } from "@/components/AuthProvider";
import { useTheme } from "@/components/ThemeProvider";
import { useLang } from "@/components/LanguageProvider";
import { Card, Label, NumberInput, PresetBar, Select, Stat } from "@/components/ui";
import { fixed, money, nonNeg, num } from "@/lib/format";

const PERIOD_LABEL = { days: "Day", weeks: "Week", months: "Month" } as const;
type PeriodType = keyof typeof PERIOD_LABEL;
const MAX_PERIODS = 1000;
const MAX_SAFE_BALANCE = 1e12;

const compact = (v: number) => {
  if (!Number.isFinite(v)) return "$0";
  return (v < 0 ? "-$" : "$") + Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(Math.abs(v));
};

export default function CompoundingCalculator() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { lang, t } = useLang();
  const vi = lang === "vi";
  const isPro = user?.plan === "pro" || user?.plan === "premium";
  const isPremium = user?.plan === "premium";

  const [start, setStart] = useState("10000");
  const [gain, setGain] = useState("1");
  const [periods, setPeriods] = useState("20");
  const [periodType, setPeriodType] = useState<PeriodType>("days");
  const [reinvest, setReinvest] = useState(100);
  const [showTable, setShowTable] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const principal = nonNeg(start);

  const { rows, ending, totalProfit, totalWithdrawn } = useMemo(() => {
    const g = Math.max(-1, num(gain) / 100);
    const n = Math.min(Math.floor(nonNeg(periods)), MAX_PERIODS);
    const r = reinvest / 100;
    let balance = principal;
    let totalProfit = 0;
    let totalWithdrawn = 0;
    const rows = [];

    for (let i = 1; i <= n; i++) {
      const profit = balance * g;
      const withdrawn = profit > 0 ? profit * (1 - r) : 0;
      const end = Math.max(0, Math.min(balance + profit - withdrawn, MAX_SAFE_BALANCE));
      rows.push({ period: i, start: balance, profit, withdrawn, end });
      totalProfit += profit;
      totalWithdrawn += withdrawn;
      balance = end;
    }
    return { rows, ending: balance, totalProfit, totalWithdrawn };
  }, [principal, gain, periods, reinvest]);

  const roi = principal > 0 ? (totalProfit / principal) * 100 : 0;
  const label = PERIOD_LABEL[periodType];

  const chartData = useMemo(
    () => [
      { name: `${label} 0`, balance: principal, principal },
      ...rows.map((r) => ({ name: `${label} ${r.period}`, balance: r.end, principal })),
    ],
    [label, principal, rows],
  );

  const yDomain = useMemo((): [number, number] => {
    const values = chartData.flatMap((d) => [d.balance, d.principal]).filter(Number.isFinite);
    const min = values.length ? Math.min(...values) : 0;
    const max = values.length ? Math.max(...values) : 0;
    if (max === 0) return [0, 100];
    if (min === max) return [Math.max(0, Math.floor(min * 0.9)), Math.ceil(max * 1.1)];
    return [Math.max(0, Math.floor(min * 0.95)), Math.ceil(max * 1.03)];
  }, [chartData]);

  const exportCsv = () => {
    if (!isPro || rows.length === 0) return;
    const header = `${label},Starting Balance,Profit Earned,Withdrawn,Ending Balance`;
    const body = rows.map((r) => `${r.period},${r.start.toFixed(2)},${r.profit.toFixed(2)},${r.withdrawn.toFixed(2)},${r.end.toFixed(2)}`).join("\n");
    const blob = new Blob([`${header}\n${body}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pipvault-compounding-${rows.length}-${periodType}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Theme-aware chart stroke colors
  const gridColor = theme === "light" ? "#E0E3EB" : "#2A2E39";
  const tickColor = theme === "light" ? "#6A6D78" : "#787B86";
  const tooltipBg = theme === "light" ? "#FFFFFF" : "#131722";
  const tooltipText = theme === "light" ? "#131722" : "#F0F3FA";

  // Premium losing-streak stress metrics based on absolute per-period %
  const rateAbs = Math.min(0.99, Math.max(0.001, Math.abs(num(gain)) / 100));
  const streak5 = Math.ceil(Math.log(0.95) / Math.log(1 - rateAbs));
  const streak10 = Math.ceil(Math.log(0.9) / Math.log(1 - rateAbs));
  const after10Losses = (1 - Math.pow(1 - rateAbs, 10)) * 100;

  return (
    <div className="space-y-4">
      <div>
        <PresetBar
          onSelect={(p) => {
            setStart(String(p.balance));
            setGain(String(p.risk));
          }}
        />
        <Card>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Label htmlFor="start">{t("start_bal")}</Label>
              <NumberInput id="start" value={start} onChange={setStart} prefix="$" />
            </div>
            <div>
              <Label htmlFor="gain">{t("gain_period")}</Label>
              <NumberInput id="gain" value={gain} onChange={setGain} suffix="%" allowNegative />
            </div>
            <div>
              <Label htmlFor="periods">{t("num_periods")}</Label>
              <NumberInput id="periods" value={periods} onChange={setPeriods} />
            </div>
            <div>
              <Label htmlFor="ptype">{t("period_type")}</Label>
              <Select id="ptype" value={periodType} onChange={(v) => setPeriodType(v as PeriodType)}>
                <option value="days">{vi ? "Ngày Giao Dịch" : "Trading Days"}</option>
                <option value="weeks">{vi ? "Tuần" : "Weeks"}</option>
                <option value="months">{vi ? "Tháng" : "Months"}</option>
              </Select>
            </div>
          </div>
          <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="reinvest">{t("reinvest_rate")}</Label>
              <span className="font-num text-sm font-semibold text-[var(--accent-gold)]">{reinvest}%</span>
            </div>
            <input
              id="reinvest"
              type="range"
              min={0}
              max={100}
              step={5}
              value={reinvest}
              onChange={(e) => setReinvest(Number(e.target.value))}
            />
            <p className="mt-1.5 text-xs text-[var(--text-muted)]">
              {vi
                ? `${100 - reinvest}% lợi nhuận mỗi kỳ được rút ra; phần còn lại tiếp tục sinh lãi kép.`
                : `${100 - reinvest}% of each period's positive profit is withdrawn; the rest compounds.`}
            </p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Stat label={t("ending_bal")} value={money(ending)} tone={ending < principal ? "risk" : "profit"} />
        <Stat label={t("total_profit")} value={money(totalProfit)} tone={totalProfit < 0 ? "risk" : "profit"} />
        <Stat label={t("total_withdrawn")} value={money(totalWithdrawn)} />
        <Stat label={t("total_roi")} value={`${fixed(roi)}%`} tone={roi < 0 ? "risk" : "profit"} />
      </div>

      <Card className="min-w-0">
        <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {vi ? `Biểu Đồ Tăng Trưởng (${rows.length} kỳ)` : `Growth Curve (${rows.length} ${label}${rows.length === 1 ? "" : "s"})`}
          </h2>
          <span className="font-num text-xs text-[var(--text-muted)]">
            {vi ? `${reinvest}% tái đầu tư · ${100 - reinvest}% rút lãi` : `${reinvest}% reinvested · ${100 - reinvest}% withdrawn`}
          </span>
        </div>
        <div className="h-72 w-full min-w-0 sm:h-80">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: tickColor, fontSize: 11, fontFamily: "var(--font-jetbrains-mono)" }}
                  tickLine={false}
                  axisLine={{ stroke: gridColor }}
                  minTickGap={24}
                />
                <YAxis
                  domain={yDomain}
                  tickFormatter={compact}
                  tick={{ fill: tickColor, fontSize: 11, fontFamily: "var(--font-jetbrains-mono)" }}
                  tickLine={false}
                  axisLine={false}
                  width={60}
                />
                <Tooltip
                  contentStyle={{
                    background: tooltipBg,
                    border: `1px solid ${gridColor}`,
                    borderRadius: 4,
                    fontSize: 12,
                    fontFamily: "var(--font-jetbrains-mono)",
                  }}
                  labelStyle={{ color: tooltipText, marginBottom: 4 }}
                  formatter={(v) => money(Number(v))}
                />
                <Legend wrapperStyle={{ fontSize: 12, color: tickColor }} />
                <Area
                  type="monotone"
                  dataKey="principal"
                  name="Starting Principal"
                  stroke={tickColor}
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  fill="none"
                  isAnimationActive={false}
                />
                <Area
                  type="monotone"
                  dataKey="balance"
                  name="Compounded Balance"
                  stroke="#089981"
                  strokeWidth={2}
                  fill="#089981"
                  fillOpacity={0.1}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs text-[var(--text-muted)]">
              Loading chart...
            </div>
          )}
        </div>
      </Card>

      {/* Premium: Losing-Streak Drawdown Stress Test */}
      <Card>
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {vi
              ? `Mô Phỏng Sức Chịu Đựng Chuỗi Thua (Mức lỗ ${fixed(Math.abs(num(gain)), 2)}% / kỳ)`
              : `Drawdown Stress Test (At ${fixed(Math.abs(num(gain)), 2)}% Risk/Loss per Period)`}
          </h2>
          {!isPremium && (
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1 rounded-[3px] border border-[#089981] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#089981] hover:bg-[#089981] hover:text-white"
            >
              <Lock size={10} /> Premium
            </Link>
          )}
        </div>
        {isPremium ? (
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            <Stat
              label={vi ? "Số lệnh chạm −5% DD" : "Losses to −5% DD"}
              value={`${streak5}`}
              hint={vi ? "kỳ thua liên tiếp" : "consecutive losing periods"}
            />
            <Stat
              label={vi ? "Số lệnh chạm −10% DD" : "Losses to −10% DD"}
              value={`${streak10}`}
              hint={vi ? "chạm giới hạn quỹ Prop" : "prop firm max DD breach"}
            />
            <Stat
              label={vi ? "Drawdown sau 10 lệnh thua" : "10-Loss Drawdown"}
              value={`-${fixed(after10Losses, 2)}%`}
              tone="risk"
              hint={vi ? "tác động lỗ kép" : "compounded loss impact"}
            />
          </div>
        ) : (
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            {vi ? (
              <>
                Nâng cấp lên{" "}
                <Link href="/pricing" className="text-[var(--accent-gold)] hover:underline">
                  Premium
                </Link>{" "}
                để mô phỏng ngưỡng chịu đựng chuỗi thua liên tiếp song song với đường tăng trưởng lãi kép.
              </>
            ) : (
              <>
                Upgrade to{" "}
                <Link href="/pricing" className="text-[var(--accent-gold)] hover:underline">
                  Premium
                </Link>{" "}
                to simulate losing-streak drawdown thresholds alongside your compounding curve.
              </>
            )}
          </p>
        )}
      </Card>

      <Card className="p-0 sm:p-0">
        <div className="flex items-center justify-between px-4 py-3 sm:px-5">
          <button
            type="button"
            onClick={() => setShowTable((s) => !s)}
            className="flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <span>
              {vi
                ? `Bảng Chi Tiết Từng Kỳ (${rows.length} kỳ)`
                : `Breakdown Table (${rows.length} ${label.toLowerCase()}${rows.length === 1 ? "" : "s"})`}
            </span>
            {showTable ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>

          {isPro ? (
            <button
              type="button"
              onClick={exportCsv}
              disabled={rows.length === 0}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] disabled:opacity-40"
            >
              <Download size={12} /> {vi ? "Xuất CSV" : "Export CSV"}
            </button>
          ) : (
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <Lock size={11} /> {vi ? "Pro: Xuất CSV" : "Pro: CSV Export"}
            </Link>
          )}
        </div>
        {showTable && (
          <div className="max-h-[26rem] overflow-auto border-t border-[var(--border-subtle)]">
            <table className="w-full min-w-[520px] text-right text-xs sm:text-sm">
              <thead className="sticky top-0 border-b border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <tr>
                  <th className="px-4 py-2.5 text-left font-medium">{vi ? "Kỳ #" : `${label} #`}</th>
                  <th className="px-4 py-2.5 font-medium">{vi ? "Số Dư Đầu Kỳ" : "Starting Balance"}</th>
                  <th className="px-4 py-2.5 font-medium">{vi ? "Lợi Nhuận" : "Profit Earned"}</th>
                  <th className="px-4 py-2.5 font-medium">{vi ? "Đã Rút" : "Withdrawn"}</th>
                  <th className="px-4 py-2.5 font-medium">{vi ? "Số Dư Cuối Kỳ" : "Ending Balance"}</th>
                </tr>
              </thead>
              <tbody className="font-num divide-y divide-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center font-sans text-xs text-[var(--text-muted)]">
                      Enter 1 or more periods to view the period-by-period compounding schedule.
                    </td>
                  </tr>
                ) : (
                  rows.map((r) => (
                    <tr key={r.period} className="hover:bg-[var(--bg-panel)]">
                      <td className="px-4 py-2 text-left text-[var(--text-muted)]">{r.period}</td>
                      <td className="px-4 py-2 text-[var(--text-body)]">{money(r.start)}</td>
                      <td className={`px-4 py-2 ${r.profit < 0 ? "text-[#F23645]" : "text-[#089981]"}`}>
                        {money(r.profit)}
                      </td>
                      <td className="px-4 py-2 text-[var(--text-muted)]">{money(r.withdrawn)}</td>
                      <td className="px-4 py-2 font-medium text-[var(--text-primary)]">{money(r.end)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
