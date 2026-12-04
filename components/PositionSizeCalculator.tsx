"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  BookOpenCheck,
  CheckCircle2,
  Info,
  Lock,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useLang } from "@/components/LanguageProvider";
import { Card, Label, NumberInput, PresetBar, Select, Stat } from "@/components/ui";
import { CURRENCY_SYMBOL, type Currency, fixed, money, nonNeg } from "@/lib/format";
import { appendJournalTrade, FREE_JOURNAL_LIMIT } from "@/lib/journal";

const INSTRUMENTS = [
  { id: "EURUSD", label: "EUR/USD", pipValue: 10 },
  { id: "GBPUSD", label: "GBP/USD", pipValue: 10 },
  { id: "AUDUSD", label: "AUD/USD", pipValue: 10 },
  { id: "NZDUSD", label: "NZD/USD", pipValue: 10 },
  { id: "USDCAD", label: "USD/CAD", pipValue: 7.3, custom: true },
  { id: "XAUUSD", label: "XAU/USD - Gold (100 oz/lot)", pipValue: 10 },
  { id: "USDJPY", label: "USD/JPY", pipValue: 6.8, custom: true },
  { id: "GBPJPY", label: "GBP/JPY", pipValue: 6.8, custom: true },
  { id: "BTCUSD", label: "BTC/USD", pipValue: 1 },
  { id: "NAS100", label: "NAS100 - US Tech 100 ($1/pt)", pipValue: 1 },
  { id: "US30", label: "US30 - Dow Jones ($1/pt)", pipValue: 1 },
] as const;

const DEFAULT_FX: Record<Currency, string> = { USD: "1", EUR: "1.08", GBP: "1.27", VND: "25400" };
const RISK_BUTTONS = [0.5, 1, 2, 3];
const BALANCE_MAX_USD = 250000;
const BALANCE_MAX_VND = 2500000000;
const PROFILES_KEY = "pipvault_saved_profiles_v1";

type SavedProfile = {
  id: string;
  name: string;
  currency: Currency;
  balance: string;
  risk: string;
  sl: string;
  instrumentId: string;
};

type LiveRates = {
  EURUSD: number;
  GBPUSD: number;
  USDJPY: number;
  USDVND: number;
  jpyPipValueUSD: number;
  live: boolean;
};

export default function PositionSizeCalculator({
  defaultInstrument = "EURUSD",
  defaultStopLoss = "20",
}: {
  defaultInstrument?: string;
  defaultStopLoss?: string;
} = {}) {
  const { user } = useAuth();
  const { lang, t } = useLang();
  const vi = lang === "vi";
  const isPro = user?.plan === "pro" || user?.plan === "premium";
  const isPremium = user?.plan === "premium";

  const [currency, setCurrency] = useState<Currency>("USD");
  const [fx, setFx] = useState(DEFAULT_FX.USD);
  const [balance, setBalance] = useState("10000");
  const [risk, setRisk] = useState("1");
  const [stopLoss, setStopLoss] = useState(defaultStopLoss);
  const [instrumentId, setInstrumentId] = useState<string>(defaultInstrument);
  const [customPip, setCustomPip] = useState(defaultInstrument === "USDCAD" ? "7.30" : "6.80");

  // Live FX rates
  const [rates, setRates] = useState<LiveRates | null>(null);
  const [syncingRates, setSyncingRates] = useState(false);

  // 1-Click Trade Journal status
  const [journalStatus, setJournalStatus] = useState<"idle" | "logged" | "limit">("idle");

  // Pro: Saved risk profiles
  const [profiles, setProfiles] = useState<SavedProfile[]>([]);
  // Premium: Spread adjuster & Prop Firm daily drawdown guard
  const [spreadPips, setSpreadPips] = useState("0");
  const [dailyLimitPct, setDailyLimitPct] = useState("5");

  const fetchLiveRates = async (applyToInputs = false) => {
    setSyncingRates(true);
    try {
      const res = await fetch("/api/rates");
      if (!res.ok) return;
      const data = (await res.json()) as LiveRates;
      setRates(data);
      if (applyToInputs) {
        if (currency === "EUR") setFx(String(data.EURUSD));
        if (currency === "GBP") setFx(String(data.GBPUSD));
        if (currency === "VND") setFx(String(data.USDVND));
        setCustomPip(String(data.jpyPipValueUSD));
      }
    } catch {
      // keep defaults
    } finally {
      setSyncingRates(false);
    }
  };

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (raw) setProfiles(JSON.parse(raw) as SavedProfile[]);
    } catch {
      // ignore
    }
    fetchLiveRates(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const instrument = INSTRUMENTS.find((i) => i.id === instrumentId) ?? INSTRUMENTS[0];
  const isCustom = "custom" in instrument && instrument.custom;
  const isGold = instrument.id === "XAUUSD";
  const pipValueUSD = isCustom ? nonNeg(customPip) : instrument.pipValue;
  const sym = CURRENCY_SYMBOL[currency];

  const bal = nonNeg(balance);
  const riskPct = nonNeg(risk);
  const fxRate = currency === "USD" ? 1 : nonNeg(fx);
  const riskAmount = (bal * riskPct) / 100;
  // For VND, fxRate is VND per 1 USD (e.g. 25,400); for EUR/GBP, fxRate is USD per 1 EUR/GBP
  const riskUSD = currency === "VND" ? (fxRate > 0 ? riskAmount / fxRate : 0) : riskAmount * fxRate;
  const slBase = nonNeg(stopLoss);
  const spread = isPremium ? nonNeg(spreadPips) : 0;
  const sl = slBase + spread;
  const lots = sl > 0 && pipValueUSD > 0 ? riskUSD / (sl * pipValueUSD) : 0;
  const pipValueAcct =
    currency === "VND" ? pipValueUSD * fxRate : fxRate > 0 ? pipValueUSD / fxRate : 0;
  const highRisk = riskPct > 2;
  const sliderMin = currency === "VND" ? 1000000 : 100;
  const sliderMax = currency === "VND" ? BALANCE_MAX_VND : BALANCE_MAX_USD;
  const sliderStep = currency === "VND" ? 1000000 : 100;

  const dailyLimit = nonNeg(dailyLimitPct);
  const tradesToDailyLimit = riskPct > 0 && dailyLimit > 0 ? Math.floor(dailyLimit / riskPct) : 0;
  const exceedsDailyBudget = isPremium && dailyLimit > 0 && riskPct > dailyLimit / 2;

  const changeCurrency = (c: Currency) => {
    setCurrency(c);
    if (c === "EUR" && rates) setFx(String(rates.EURUSD));
    else if (c === "GBP" && rates) setFx(String(rates.GBPUSD));
    else if (c === "VND") {
      setFx(String(rates?.USDVND ?? 25400));
      if (nonNeg(balance) < 1000000) setBalance("250000000");
    } else {
      setFx(DEFAULT_FX[c]);
      if (currency === "VND") setBalance("10000");
    }
  };

  const handleLogToJournal = () => {
    if (lots <= 0) return;
    const res = appendJournalTrade(
      {
        instrument: instrument.id,
        side: "long",
        lots: Number(lots.toFixed(4)),
        stopLossPips: sl,
        riskAmount: Number(riskAmount.toFixed(2)),
        currencySymbol: sym,
        outcome: "open",
        rMultiple: 0,
        pnl: 0,
        notes: `Sized from ${sym}${bal.toLocaleString("en-US")} (${riskPct}% risk, ${sl}p SL)`,
      },
      user?.email,
      isPro,
    );
    setJournalStatus(res.ok ? "logged" : "limit");
    setTimeout(() => setJournalStatus("idle"), 4500);
  };

  const saveCurrentProfile = () => {
    if (!isPro) return;
    const next: SavedProfile = {
      id: String(Date.now()),
      name: `${instrument.id} · ${sym}${bal.toLocaleString("en-US")} (${riskPct}%)`,
      currency,
      balance,
      risk,
      sl: stopLoss,
      instrumentId,
    };
    const updated = [next, ...profiles].slice(0, 6);
    setProfiles(updated);
    localStorage.setItem(PROFILES_KEY, JSON.stringify(updated));
  };

  const deleteProfile = (id: string) => {
    const updated = profiles.filter((p) => p.id !== id);
    setProfiles(updated);
    localStorage.setItem(PROFILES_KEY, JSON.stringify(updated));
  };

  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <div className="min-w-0 lg:col-span-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <PresetBar
            onSelect={(p) => {
              setBalance(String(p.balance));
              setRisk(String(p.risk));
            }}
          />
          {rates && (
            <button
              type="button"
              onClick={() => fetchLiveRates(true)}
              disabled={syncingRates}
              title="Apply live market FX rates"
              className="font-num mb-3.5 inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <RefreshCw size={11} className={syncingRates ? "animate-spin" : ""} />
              {rates.live ? "Live FX" : "FX"}: EUR {rates.EURUSD} · JPY {rates.USDJPY}
            </button>
          )}
        </div>

        <Card className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="currency">{t("acct_currency")}</Label>
              <Select id="currency" value={currency} onChange={(v) => changeCurrency(v as Currency)}>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="VND">VND (₫)</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="instrument">{t("instrument")}</Label>
              <Select id="instrument" value={instrumentId} onChange={setInstrumentId}>
                {INSTRUMENTS.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.label} (${fixed(i.pipValue)}/pip)
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {isGold && (
            <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--text-primary)]">
                {vi ? "Quy chuẩn hợp đồng XAU/USD:" : "XAU/USD Contract Spec:"}
              </span>{" "}
              {vi ? "1 Lot Chuẩn = 100 oz · " : "1 Standard Lot = 100 oz · "}
              <span className="font-num text-[var(--text-primary)]">
                {vi ? "1 Pip = $0.10 ($10/pip)" : "1 Pip = $0.10 move ($10/pip)"}
              </span>{" "}
              ·{" "}
              <span className="font-num text-[var(--text-primary)]">
                {vi ? "1 Point = $0.01 ($1/point)" : "1 Point = $0.01 move ($1/pt)"}
              </span>
            </div>
          )}

          {currency !== "USD" && (
            <div>
              <Label htmlFor="fx">
                {currency === "VND"
                  ? vi
                    ? "Tỷ giá quy đổi (1 USD = ? VND)"
                    : "Exchange Rate (1 USD = ? VND)"
                  : vi
                    ? `Tỷ giá quy đổi (1 ${currency} = ? USD)`
                    : `Exchange Rate (1 ${currency} = ? USD)`}
              </Label>
              <NumberInput id="fx" value={fx} onChange={setFx} suffix={currency === "VND" ? "VND" : "USD"} />
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {vi
                  ? "Giá trị pip được niêm yết theo USD. Bấm nút Tỷ giá Live ở trên để đồng bộ tỷ giá thị trường."
                  : "Pip values are quoted in USD. Click Live FX above to sync the live exchange rate."}
              </p>
            </div>
          )}

          {isCustom && (
            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="customPip">Pip Value per Standard Lot (override)</Label>
                {rates && (
                  <button
                    type="button"
                    onClick={() => setCustomPip(String(rates.jpyPipValueUSD))}
                    className="font-num mb-1 cursor-pointer text-[11px] text-[var(--accent-gold)] hover:underline"
                  >
                    Use live (${rates.jpyPipValueUSD}/pip)
                  </button>
                )}
              </div>
              <NumberInput id="customPip" value={customPip} onChange={setCustomPip} prefix="$" suffix="/ pip" />
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                JPY pair pip values float with the USD/JPY rate (≈ $1,000 ÷ USD/JPY price). Default $6.80.
              </p>
            </div>
          )}

          <div>
            <Label htmlFor="balance">{t("acct_balance")}</Label>
            <NumberInput id="balance" value={balance} onChange={setBalance} prefix={sym} />
            <input
              type="range"
              min={sliderMin}
              max={sliderMax}
              step={sliderStep}
              value={Math.max(sliderMin, Math.min(bal, sliderMax))}
              onChange={(e) => setBalance(e.target.value)}
              className="mt-2.5"
              aria-label="Account balance slider"
            />
            <div className="font-num mt-1 flex justify-between text-[11px] text-[var(--text-muted)]">
              <span>{money(sliderMin, sym, 0)}</span>
              <span>{money(sliderMax, sym, 0)}</span>
            </div>
          </div>

          <div>
            <Label htmlFor="risk">{t("risk_pct")}</Label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="sm:w-36">
                <NumberInput id="risk" value={risk} onChange={setRisk} suffix="%" />
              </div>
              <div className="grid flex-1 grid-cols-4 gap-1.5">
                {RISK_BUTTONS.map((r) => {
                  const active = riskPct === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRisk(String(r))}
                      className={`font-num cursor-pointer rounded-[4px] border py-2 text-xs font-medium ${
                        active
                          ? r > 2
                            ? "border-[#F23645] bg-[var(--bg-elevated)] text-[#F23645]"
                            : "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {r}%
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="sl">{t("stop_loss")}</Label>
            <NumberInput id="sl" value={stopLoss} onChange={setStopLoss} suffix="pips" />
            <p className="mt-1.5 flex items-start gap-1.5 text-xs text-[var(--text-muted)]">
              <Info size={13} className="mt-0.5 shrink-0 text-[var(--text-muted)]" />
              {vi
                ? "Với Vàng (XAU/USD): 1 Pip = biến động $0.10 / 10 points ($10/pip cho 1 lot chuẩn 100 oz)"
                : "For XAUUSD, 1 Pip = $0.10 price move / 10 points ($10/pip per 100 oz standard lot)"}
            </p>
          </div>

          {/* Premium Feature: Prop Firm Drawdown Guard & Spread Adjuster */}
          <div className="border-t border-[var(--border-subtle)] pt-4">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <ShieldAlert size={13} className="text-[var(--accent-green)]" />{" "}
                {vi ? "Bộ Đệm Spread & Hạn Mức Lỗ Ngày Quỹ Prop" : "Prop Firm Drawdown Guard & Spread Adjuster"}
              </span>
              {!isPremium && (
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-1 rounded-[3px] border border-[var(--accent-green)] px-2 py-0.5 text-[10px] font-semibold uppercase text-[var(--accent-green)] hover:bg-[var(--accent-green)] hover:text-white"
                >
                  <Lock size={10} /> Premium
                </Link>
              )}
            </div>
            {isPremium ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <Label htmlFor="spread">{vi ? "Cộng Bù Spread Sàn (Pips)" : "Broker Spread Buffer (Pips)"}</Label>
                  <NumberInput id="spread" value={spreadPips} onChange={setSpreadPips} suffix="pips" />
                </div>
                <div>
                  <Label htmlFor="daily-limit">{vi ? "Giới Hạn Lỗ Ngày Quỹ (%)" : "Prop Firm Daily Loss Limit"}</Label>
                  <NumberInput id="daily-limit" value={dailyLimitPct} onChange={setDailyLimitPct} suffix="%" />
                </div>
              </div>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">
                {vi ? (
                  <>
                    Nâng cấp lên{" "}
                    <Link href="/pricing" className="text-[var(--accent-gold)] hover:underline">
                      Premium
                    </Link>{" "}
                    để cộng trực tiếp spread sàn vào công thức tính lot, hoặc dùng{" "}
                    <Link href="/prop-tracker" className="text-[var(--accent-gold)] hover:underline">
                      Theo Dõi Quỹ Prop Firm
                    </Link>{" "}
                    miễn phí.
                  </>
                ) : (
                  <>
                    Upgrade to{" "}
                    <Link href="/pricing" className="text-[var(--accent-gold)] hover:underline">
                      Premium
                    </Link>{" "}
                    to factor broker spread directly into lot size, or open the free{" "}
                    <Link href="/prop-tracker" className="text-[var(--accent-gold)] hover:underline">
                      Prop Firm Tracker
                    </Link>
                    .
                  </>
                )}
              </p>
            )}
          </div>
        </Card>
      </div>

      <div className="min-w-0 lg:col-span-2">
        <Card className="lg:sticky lg:top-18">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {vi ? "Khối Lượng Vào Lệnh" : "Position Size"}
            </h2>
            <div className="flex items-center gap-1.5">
              {isPro ? (
                <button
                  type="button"
                  onClick={saveCurrentProfile}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
                >
                  <Bookmark size={11} /> {vi ? "Lưu mẫu" : "Save"}
                </button>
              ) : (
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                >
                  <Lock size={10} /> {vi ? "Pro: Lưu mẫu" : "Pro: Save"}
                </Link>
              )}
              <span className="font-num rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-xs text-[var(--text-body)]">
                {instrument.id}
              </span>
            </div>
          </div>

          <div className="mt-4 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
              {t("standard_lots")}
            </div>
            <div className="font-num mt-1 text-4xl font-bold tracking-tight text-[var(--accent-green)] sm:text-5xl">
              {fixed(lots)}
            </div>
            <div className="font-num mt-1 text-xs text-[var(--text-muted)]">
              {vi ? "Chính xác:" : "Exact:"} {fixed(lots, 4)} lots {isGold ? `(${fixed(lots * 100, 1)} oz)` : ""}
              {isPremium && spread > 0 ? ` · SL ${fixed(sl, 1)}p` : ""}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <Stat label={t("mini_lots")} value={fixed(lots * 10)} hint={vi ? "0.1 lot / mini" : "0.1 lot each"} />
            <Stat label={t("micro_lots")} value={fixed(lots * 100, 1)} hint={vi ? "0.01 lot / micro" : "0.01 lot each"} />
            <Stat
              label={t("risk_amount")}
              value={money(riskAmount, sym)}
              tone="risk"
              hint={vi ? `${fixed(riskPct)}% số dư` : `${fixed(riskPct)}% of balance`}
            />
            <Stat
              label={t("pip_value")}
              value={money(lots * pipValueAcct, sym)}
              hint={vi ? "mỗi pip ở khối lượng này" : "per pip at this size"}
            />
          </div>

          {/* 1-Click Log Trade to Journal */}
          <div className="mt-3">
            <button
              type="button"
              onClick={handleLogToJournal}
              disabled={lots <= 0}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[var(--accent-gold)] py-2 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <BookOpenCheck size={14} /> {t("log_to_journal")}
            </button>
            {journalStatus === "logged" && (
              <div className="mt-2 flex items-center justify-between rounded-[4px] border border-[var(--accent-green)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--accent-green)]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={13} /> {t("saved_to_journal")}
                </span>
                <Link href="/journal" className="font-semibold underline">
                  {t("open_journal")}
                </Link>
              </div>
            )}
            {journalStatus === "limit" && (
              <div className="mt-2 rounded-[4px] border border-[var(--accent-gold)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-body)]">
                Free tier includes {FREE_JOURNAL_LIMIT} journal trades.{" "}
                <Link href="/pricing" className="font-semibold text-[var(--accent-gold)] underline">
                  Upgrade to Pro
                </Link>{" "}
                for unlimited trades &amp; CSV export.
              </div>
            )}
          </div>

          <div className="mt-3 space-y-2">
            {highRisk ? (
              <div className="flex items-start gap-2 rounded-[4px] border border-[var(--accent-red)] bg-[var(--bg-canvas)] px-3 py-2.5 text-xs text-[var(--accent-red)]">
                <AlertTriangle size={15} className="mt-0.5 shrink-0" />
                <span>{t("high_risk_warn")}</span>
              </div>
            ) : (
              <div className="flex items-start gap-2 rounded-[4px] border border-[var(--accent-green)] bg-[var(--bg-canvas)] px-3 py-2.5 text-xs text-[var(--accent-green)]">
                <ShieldCheck size={15} className="mt-0.5 shrink-0" />
                <span>{t("safe_risk_msg")}</span>
              </div>
            )}

            {isPremium && dailyLimit > 0 && (
              <div
                className={`rounded-[4px] border bg-[var(--bg-canvas)] px-3 py-2 text-xs ${
                  exceedsDailyBudget
                    ? "border-[var(--accent-red)] text-[var(--accent-red)]"
                    : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                }`}
              >
                <span className="font-semibold">Daily Limit Guard ({dailyLimit}%):</span>{" "}
                <span className="font-num">{tradesToDailyLimit}</span> consecutive losses allowed before breaching daily
                cap.
              </div>
            )}
          </div>

          {isPro && profiles.length > 0 && (
            <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Saved Risk Profiles
              </div>
              <div className="space-y-1.5">
                {profiles.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setCurrency(p.currency);
                        setBalance(p.balance);
                        setRisk(p.risk);
                        setStopLoss(p.sl);
                        setInstrumentId(p.instrumentId);
                      }}
                      className="font-num cursor-pointer truncate text-left text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                    >
                      {p.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProfile(p.id)}
                      aria-label="Delete profile"
                      className="cursor-pointer p-1 text-[var(--text-muted)] hover:text-[var(--accent-red)]"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
