"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Download, Lock, Plus, Trash2 } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useAuth } from "@/components/AuthProvider";
import { useTheme } from "@/components/ThemeProvider";
import { useLang } from "@/components/LanguageProvider";
import { Card, Label, NumberInput, Select, Stat } from "@/components/ui";
import { fixed, money, nonNeg } from "@/lib/format";
import {
  FREE_JOURNAL_LIMIT,
  loadJournal,
  saveJournal,
  type JournalTrade,
  type TradeOutcome,
  type TradeSide,
} from "@/lib/journal";

export default function TradeJournalView() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const { lang } = useLang();
  const vi = lang === "vi";
  const isPro = user?.plan === "pro" || user?.plan === "premium";

  const [trades, setTrades] = useState<JournalTrade[]>([]);
  const [mounted, setMounted] = useState(false);

  // Quick-add form
  const [instrument, setInstrument] = useState("XAUUSD");
  const [side, setSide] = useState<TradeSide>("long");
  const [lots, setLots] = useState("0.20");
  const [riskAmount, setRiskAmount] = useState("100");
  const [outcome, setOutcome] = useState<TradeOutcome>("win");
  const [rTarget, setRTarget] = useState("2");
  const [notes, setNotes] = useState("");
  const [limitError, setLimitError] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTrades(loadJournal(user?.email));
    if (user?.email && isPro) {
      fetch("/api/journal")
        .then((r) => (r.ok ? r.json() : null))
        .then((d: { cloudSynced?: boolean; trades?: JournalTrade[] } | null) => {
          if (d?.cloudSynced && Array.isArray(d.trades)) {
            setTrades(d.trades);
            saveJournal(d.trades, user.email);
          }
        })
        .catch(() => {});
    }
  }, [user?.email, isPro]);

  const updateTrades = (next: JournalTrade[]) => {
    setTrades(next);
    saveJournal(next, user?.email);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPro && trades.length >= FREE_JOURNAL_LIMIT) {
      setLimitError(true);
      return;
    }
    setLimitError(false);

    const risk = nonNeg(riskAmount);
    const rAbs = nonNeg(rTarget);
    const rMult = outcome === "win" ? rAbs : outcome === "loss" ? -1 : 0;
    const pnl = Number((risk * rMult).toFixed(2));

    const entry: JournalTrade = {
      id: `trd_${Date.now()}`,
      createdAt: new Date().toISOString(),
      instrument,
      side,
      lots: nonNeg(lots),
      stopLossPips: 0,
      riskAmount: risk,
      currencySymbol: "$",
      outcome,
      rMultiple: rMult,
      pnl,
      notes: notes.trim(),
    };
    updateTrades([entry, ...trades]);
    if (user?.email && isPro) {
      fetch("/api/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trade: entry }),
      }).catch(() => {});
    }
    setNotes("");
  };

  const setTradeOutcome = (id: string, nextOutcome: TradeOutcome) => {
    let updatedItem: JournalTrade | null = null;
    const next = trades.map((t) => {
      if (t.id !== id) return t;
      const rMult = nextOutcome === "win" ? (t.rMultiple > 0 ? t.rMultiple : 2) : nextOutcome === "loss" ? -1 : 0;
      updatedItem = { ...t, outcome: nextOutcome, rMultiple: rMult, pnl: Number((t.riskAmount * rMult).toFixed(2)) };
      return updatedItem;
    });
    updateTrades(next);
    if (user?.email && isPro && updatedItem) {
      fetch("/api/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trade: updatedItem }),
      }).catch(() => {});
    }
  };

  const deleteTrade = (id: string) => {
    updateTrades(trades.filter((t) => t.id !== id));
    if (user?.email && isPro) {
      fetch(`/api/journal?id=${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => {});
    }
    setLimitError(false);
  };

  const stats = useMemo(() => {
    const closed = trades.filter((t) => t.outcome !== "open");
    const wins = closed.filter((t) => t.outcome === "win");
    const losses = closed.filter((t) => t.outcome === "loss");
    const winRate = closed.length > 0 ? (wins.length / closed.length) * 100 : 0;
    const grossWin = wins.reduce((s, t) => s + Math.max(0, t.pnl), 0);
    const grossLoss = losses.reduce((s, t) => s + Math.abs(Math.min(0, t.pnl)), 0);
    const profitFactor = grossLoss > 0 ? grossWin / grossLoss : grossWin > 0 ? 99 : 0;
    const netPnl = closed.reduce((s, t) => s + t.pnl, 0);
    const avgR = closed.length > 0 ? closed.reduce((s, t) => s + t.rMultiple, 0) / closed.length : 0;

    // Build chronological equity curve
    const chronological = [...closed].reverse();
    let cum = 0;
    const curve = [{ name: "Start", pnl: 0 }];
    chronological.forEach((t, i) => {
      cum = Number((cum + t.pnl).toFixed(2));
      curve.push({ name: `#${i + 1} ${t.instrument}`, pnl: cum });
    });

    return { total: trades.length, closedCount: closed.length, winRate, profitFactor, netPnl, avgR, curve };
  }, [trades]);

  const exportCsv = () => {
    if (!isPro || trades.length === 0) return;
    const header = "Date,Instrument,Side,Lots,Risk,Outcome,R-Multiple,PnL,Notes";
    const rows = trades
      .map(
        (t) =>
          `${t.createdAt.slice(0, 10)},${t.instrument},${t.side},${t.lots},${t.riskAmount},${t.outcome},${t.rMultiple},${t.pnl},"${(t.notes || "").replace(/"/g, '""')}"`,
      )
      .join("\n");
    const blob = new Blob([`${header}\n${rows}`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `pipvault-trade-journal-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const gridColor = theme === "light" ? "#E4DFD4" : "#222631";
  const tickColor = theme === "light" ? "#70727A" : "#747782";
  const tooltipBg = theme === "light" ? "#FFFFFF" : "#10131A";

  return (
    <div className="space-y-5">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Stat
          label={vi ? "Tổng Số Lệnh" : "Logged Trades"}
          value={`${stats.total}${!isPro ? ` / ${FREE_JOURNAL_LIMIT}` : ""}`}
          hint={isPro ? (vi ? "Không giới hạn (Pro)" : "Unlimited (Pro)") : vi ? "Giới hạn miễn phí" : "Free tier limit"}
        />
        <Stat
          label={vi ? "Tỷ Lệ Thắng" : "Win Rate"}
          value={`${fixed(stats.winRate, 1)}%`}
          tone={stats.winRate >= 50 ? "profit" : "default"}
          hint={`${stats.closedCount} ${vi ? "lệnh đã đóng" : "closed"}`}
        />
        <Stat
          label="Profit Factor"
          value={stats.profitFactor >= 99 ? "∞" : fixed(stats.profitFactor, 2)}
          tone={stats.profitFactor >= 1.5 ? "profit" : "default"}
        />
        <Stat label={vi ? "Lãi / Lỗ Ròng" : "Net P&L"} value={money(stats.netPnl)} tone={stats.netPnl < 0 ? "risk" : "profit"} />
        <Stat
          label={vi ? "Kỳ Vọng TB" : "Avg Expectancy"}
          value={`${stats.avgR >= 0 ? "+" : ""}${fixed(stats.avgR, 2)}R`}
          tone={stats.avgR < 0 ? "risk" : "profit"}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-5">
        {/* Quick Add Trade */}
        <Card className="lg:col-span-2">
          <div className="border-b border-[var(--border-subtle)] pb-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {vi ? "Ghi Lệnh Mới" : "Log New Trade"}
            </h2>
          </div>
          <form onSubmit={handleAdd} className="mt-4 space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="j-inst">{vi ? "Sản Phẩm" : "Instrument"}</Label>
                <Select id="j-inst" value={instrument} onChange={setInstrument}>
                  <option value="XAUUSD">XAU/USD</option>
                  <option value="EURUSD">EUR/USD</option>
                  <option value="GBPUSD">GBP/USD</option>
                  <option value="USDJPY">USD/JPY</option>
                  <option value="GBPJPY">GBP/JPY</option>
                  <option value="BTCUSD">BTC/USD</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="j-side">{vi ? "Chiều Lệnh" : "Direction"}</Label>
                <Select id="j-side" value={side} onChange={(v) => setSide(v as TradeSide)}>
                  <option value="long">{vi ? "Mua (Long)" : "Long (Buy)"}</option>
                  <option value="short">{vi ? "Bán (Short)" : "Short (Sell)"}</option>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="j-lots">{vi ? "Khối Lượng (Lots)" : "Lot Size"}</Label>
                <NumberInput id="j-lots" value={lots} onChange={setLots} />
              </div>
              <div>
                <Label htmlFor="j-risk">{vi ? "Rủi Ro ($)" : "Risk ($)"}</Label>
                <NumberInput id="j-risk" value={riskAmount} onChange={setRiskAmount} prefix="$" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="j-out">{vi ? "Kết Quả" : "Outcome"}</Label>
                <Select id="j-out" value={outcome} onChange={(v) => setOutcome(v as TradeOutcome)}>
                  <option value="win">{vi ? "Thắng (Win)" : "Win"}</option>
                  <option value="loss">{vi ? "Thua (−1R)" : "Loss (−1R)"}</option>
                  <option value="breakeven">{vi ? "Hòa Vốn (0R)" : "Breakeven (0R)"}</option>
                  <option value="open">{vi ? "Đang Mở" : "Open"}</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="j-rmult">{vi ? "Tỷ Lệ Thưởng (R)" : "Reward (R)"}</Label>
                <NumberInput id="j-rmult" value={rTarget} onChange={setRTarget} suffix="R" />
              </div>
            </div>

            <div>
              <Label htmlFor="j-notes">{vi ? "Ghi Chú Setup" : "Setup Notes"}</Label>
              <input
                id="j-notes"
                type="text"
                placeholder={vi ? "VD: Quét thanh khoản phiên Âu + FVG" : "e.g., London open sweep + FVG entry"}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-2 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none focus:border-[var(--accent-gold)]"
              />
            </div>

            {limitError && (
              <div className="rounded-[4px] border border-[var(--accent-gold)] bg-[var(--bg-canvas)] p-2.5 text-xs text-[var(--text-body)]">
                {vi ? `Gói miễn phí giới hạn ${FREE_JOURNAL_LIMIT} lệnh. ` : `Free tier is limited to ${FREE_JOURNAL_LIMIT} trades. `}
                <Link href="/pricing" className="font-semibold text-[var(--accent-gold)] underline">
                  {vi ? "Nâng cấp Pro" : "Upgrade to Pro"}
                </Link>{" "}
                {vi ? "để lưu không giới hạn & đồng bộ Cloud." : "for unlimited trades & cloud sync."}
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[4px] bg-[var(--accent-gold)] py-2 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
            >
              <Plus size={14} /> {vi ? "Thêm Vào Nhật Ký" : "Add Trade to Journal"}
            </button>
          </form>
        </Card>

        {/* Cumulative Equity Curve */}
        <Card className="min-w-0 lg:col-span-3">
          <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {vi ? "Biểu Đồ Tăng Trưởng P&L (Equity Curve)" : "Cumulative P&L Equity Curve"}
            </h2>
            <span className="font-num text-xs text-[var(--text-muted)]">
              {stats.closedCount} {vi ? "lệnh đã đóng" : "closed trades"}
            </span>
          </div>
          <div className="h-64 w-full min-w-0">
            {mounted ? (
              stats.curve.length > 1 ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <AreaChart data={stats.curve} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                    <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: tickColor, fontSize: 11 }} tickLine={false} axisLine={{ stroke: gridColor }} />
                    <YAxis tickFormatter={(v) => `$${v}`} tick={{ fill: tickColor, fontSize: 11 }} tickLine={false} axisLine={false} width={54} />
                    <Tooltip
                      contentStyle={{ background: tooltipBg, border: `1px solid ${gridColor}`, borderRadius: 4, fontSize: 12 }}
                      formatter={(v) => money(Number(v))}
                    />
                    <Area
                      type="monotone"
                      dataKey="pnl"
                      name="Cumulative P&L"
                      stroke="#C9A648"
                      strokeWidth={2}
                      fill="#C9A648"
                      fillOpacity={0.14}
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full flex-col items-center justify-center rounded-[4px] border border-dashed border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 text-center text-xs text-[var(--text-muted)]">
                  {vi ? (
                    <>
                      Ghi ít nhất 1 lệnh đã đóng (hoặc bấm <strong>Lưu Lệnh Vào Nhật Ký</strong> từ Công Cụ Tính Lot
                      Size) để vẽ đường Equity Curve thực tế.
                    </>
                  ) : (
                    <>
                      Log at least 1 closed trade (or click <strong>Log Trade to Journal</strong> from the Position Size
                      Calculator) to plot your real equity curve.
                    </>
                  )}
                </div>
              )
            ) : null}
          </div>
        </Card>
      </div>

      {/* Trade Log Table */}
      <Card className="p-0 sm:p-0">
        <div className="flex items-center justify-between px-4 py-3 sm:px-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {vi ? `Lịch Sử Giao Dịch (${trades.length})` : `Trade History (${trades.length})`}
          </h2>
          {isPro ? (
            <button
              type="button"
              onClick={exportCsv}
              disabled={trades.length === 0}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] disabled:opacity-40"
            >
              <Download size={12} /> {vi ? "Xuất CSV" : "Export CSV"}
            </button>
          ) : (
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <Lock size={11} /> {vi ? "Pro: Xuất CSV & Không Giới Hạn" : "Pro: CSV Export & Unlimited"}
            </Link>
          )}
        </div>

        <div className="overflow-x-auto border-t border-[var(--border-subtle)]">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              <tr>
                <th className="px-4 py-2.5 font-medium">{vi ? "Ngày" : "Date"}</th>
                <th className="px-4 py-2.5 font-medium">{vi ? "Sản phẩm" : "Instrument"}</th>
                <th className="px-4 py-2.5 font-medium">Lots</th>
                <th className="px-4 py-2.5 font-medium">{vi ? "Rủi ro" : "Risk"}</th>
                <th className="px-4 py-2.5 font-medium">{vi ? "Kết quả" : "Outcome"}</th>
                <th className="px-4 py-2.5 text-right font-medium">P&amp;L</th>
                <th className="px-4 py-2.5 font-medium">{vi ? "Ghi chú" : "Notes"}</th>
                <th className="px-4 py-2.5 text-right font-medium">{vi ? "Xóa" : "Action"}</th>
              </tr>
            </thead>
            <tbody className="font-num divide-y divide-[var(--border-subtle)] bg-[var(--bg-canvas)]">
              {trades.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center font-sans text-xs text-[var(--text-muted)]">
                    {vi ? (
                      <>
                        Chưa có lệnh nào được ghi. Thêm lệnh ở trên hoặc chuyển thẳng từ{" "}
                        <Link href="/" className="text-[var(--accent-gold)] hover:underline">
                          Công Cụ Tính Lot Size
                        </Link>
                        .
                      </>
                    ) : (
                      <>
                        No trades logged yet. Add a trade above or send one straight from the{" "}
                        <Link href="/" className="text-[var(--accent-gold)] hover:underline">
                          Position Size Calculator
                        </Link>
                        .
                      </>
                    )}
                  </td>
                </tr>
              ) : (
                trades.map((t) => (
                  <tr key={t.id} className="hover:bg-[var(--bg-panel)]">
                    <td className="px-4 py-2.5 text-[var(--text-muted)]">{t.createdAt.slice(0, 10)}</td>
                    <td className="px-4 py-2.5 font-semibold text-[var(--text-primary)]">
                      {t.instrument}{" "}
                      <span
                        className={`ml-1 rounded-[3px] px-1 py-0.5 text-[10px] uppercase ${
                          t.side === "long" ? "text-[var(--accent-green)]" : "text-[var(--accent-red)]"
                        }`}
                      >
                        {t.side}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-[var(--text-body)]">{fixed(t.lots, 2)}</td>
                    <td className="px-4 py-2.5 text-[var(--text-muted)]">{money(t.riskAmount, t.currencySymbol)}</td>
                    <td className="px-4 py-2.5">
                      <div className="inline-flex gap-1 font-sans">
                        {(["win", "loss", "breakeven", "open"] as TradeOutcome[]).map((o) => (
                          <button
                            key={o}
                            type="button"
                            onClick={() => setTradeOutcome(t.id, o)}
                            className={`cursor-pointer rounded-[3px] border px-1.5 py-0.5 text-[10px] font-medium uppercase ${
                              t.outcome === o
                                ? o === "win"
                                  ? "border-[var(--accent-green)] bg-[var(--accent-green)]/15 text-[var(--accent-green)]"
                                  : o === "loss"
                                    ? "border-[var(--accent-red)] bg-[var(--accent-red)]/15 text-[var(--accent-red)]"
                                    : "border-[var(--accent-gold)] bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]"
                                : "border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {o === "breakeven" ? "BE" : o}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td
                      className={`px-4 py-2.5 text-right font-semibold ${
                        t.pnl > 0
                          ? "text-[var(--accent-green)]"
                          : t.pnl < 0
                            ? "text-[var(--accent-red)]"
                            : "text-[var(--text-muted)]"
                      }`}
                    >
                      {t.pnl > 0 ? "+" : ""}
                      {money(t.pnl, t.currencySymbol)}
                    </td>
                    <td className="max-w-[200px] truncate px-4 py-2.5 font-sans text-[var(--text-muted)]">
                      {t.notes || "—"}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => deleteTrade(t.id)}
                        aria-label="Delete trade"
                        className="cursor-pointer p-1 text-[var(--text-muted)] hover:text-[var(--accent-red)]"
                      >
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
