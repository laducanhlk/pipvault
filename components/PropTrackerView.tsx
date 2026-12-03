"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AlertTriangle, BellRing, Lock, Plus, RotateCcw, ShieldCheck, Trash2 } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useLang } from "@/components/LanguageProvider";
import { Card, Label, NumberInput, Select, Stat } from "@/components/ui";
import { fixed, money, nonNeg, num } from "@/lib/format";

type DrawdownMode = "static" | "trailing";

type PropAccount = {
  id: string;
  name: string;
  startingBalance: number;
  currentBalance: number;
  highWaterMark: number;
  todayPnl: number;
  targetPct: number;
  dailyLimitPct: number;
  maxDdPct: number;
  ddMode: DrawdownMode;
};

const FREE_PROP_LIMIT = 1;

const DEFAULT_ACCOUNT: PropAccount = {
  id: "prop_default_ftmo",
  name: "FTMO $100K — Phase 1",
  startingBalance: 100000,
  currentBalance: 102400,
  highWaterMark: 102400,
  todayPnl: -800,
  targetPct: 10,
  dailyLimitPct: 5,
  maxDdPct: 10,
  ddMode: "static",
};

const storageKey = (email?: string | null) =>
  email ? `pipvault_prop_${email.toLowerCase()}` : "pipvault_prop_guest";

export default function PropTrackerView() {
  const { user } = useAuth();
  const { lang } = useLang();
  const vi = lang === "vi";
  const isPremium = user?.plan === "premium";

  const [accounts, setAccounts] = useState<PropAccount[]>([DEFAULT_ACCOUNT]);
  const [selectedId, setSelectedId] = useState<string>(DEFAULT_ACCOUNT.id);
  const [sessionDelta, setSessionDelta] = useState("");

  // Add account form
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("FundedNext $50K — Phase 1");
  const [newBal, setNewBal] = useState("50000");
  const [newTarget, setNewTarget] = useState("10");
  const [newDaily, setNewDaily] = useState("5");
  const [newMaxDd, setNewMaxDd] = useState("10");
  const [newMode, setNewMode] = useState<DrawdownMode>("static");

  // Telegram Alert
  const [chatId, setChatId] = useState("");
  const [alertStatus, setAlertStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [sendingAlert, setSendingAlert] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey(user?.email));
      if (raw) {
        const parsed = JSON.parse(raw) as PropAccount[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setAccounts(parsed);
          setSelectedId(parsed[0].id);
        }
      }
    } catch {
      // keep default
    }
  }, [user?.email]);

  const persist = (next: PropAccount[]) => {
    setAccounts(next);
    localStorage.setItem(storageKey(user?.email), JSON.stringify(next));
  };

  const visibleAccounts = isPremium ? accounts : accounts.slice(0, FREE_PROP_LIMIT);
  const active = visibleAccounts.find((a) => a.id === selectedId) ?? visibleAccounts[0];

  // Calculations for active prop account
  const targetProfit = (active.startingBalance * active.targetPct) / 100;
  const currentProfit = active.currentBalance - active.startingBalance;
  const targetProgress = targetProfit > 0 ? Math.max(0, Math.min(100, (currentProfit / targetProfit) * 100)) : 0;

  const dailyLimitUsd = (active.startingBalance * active.dailyLimitPct) / 100;
  const dailyLossUsed = Math.max(0, -active.todayPnl);
  const dailyRemaining = Math.max(0, dailyLimitUsd - dailyLossUsed);
  const dailyUsedPct = dailyLimitUsd > 0 ? Math.min(100, (dailyLossUsed / dailyLimitUsd) * 100) : 0;

  const maxDdUsd = (active.startingBalance * active.maxDdPct) / 100;
  const floorReference = active.ddMode === "trailing" ? active.highWaterMark : active.startingBalance;
  const maxDdFloor = Math.max(0, floorReference - maxDdUsd);
  const overallBuffer = Math.max(0, active.currentBalance - maxDdFloor);

  const halfPctRisk = active.startingBalance * 0.005;
  const lossesLeftHalfPct = halfPctRisk > 0 ? Math.floor(dailyRemaining / halfPctRisk) : 0;
  const dangerZone = dailyUsedPct >= 70;

  const applySessionPnl = (e: React.FormEvent) => {
    e.preventDefault();
    const delta = num(sessionDelta);
    if (delta === 0) return;
    const next = accounts.map((a) => {
      if (a.id !== active.id) return a;
      const nextBal = Math.max(0, a.currentBalance + delta);
      return {
        ...a,
        currentBalance: nextBal,
        highWaterMark: Math.max(a.highWaterMark, nextBal),
        todayPnl: a.todayPnl + delta,
      };
    });
    persist(next);
    setSessionDelta("");
  };

  const resetDay = () => {
    persist(accounts.map((a) => (a.id === active.id ? { ...a, todayPnl: 0 } : a)));
  };

  const createAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPremium && accounts.length >= FREE_PROP_LIMIT) return;
    const startBal = nonNeg(newBal) || 50000;
    const acc: PropAccount = {
      id: `prop_${Date.now()}`,
      name: newName.trim() || "Prop Challenge",
      startingBalance: startBal,
      currentBalance: startBal,
      highWaterMark: startBal,
      todayPnl: 0,
      targetPct: nonNeg(newTarget) || 10,
      dailyLimitPct: nonNeg(newDaily) || 5,
      maxDdPct: nonNeg(newMaxDd) || 10,
      ddMode: newMode,
    };
    const next = [...accounts, acc];
    persist(next);
    setSelectedId(acc.id);
    setShowAdd(false);
  };

  const deleteAccount = (id: string) => {
    if (accounts.length <= 1) return;
    const next = accounts.filter((a) => a.id !== id);
    persist(next);
    setSelectedId(next[0].id);
  };

  const sendTelegramTest = async () => {
    if (!isPremium) return;
    setAlertStatus(null);
    if (!chatId.trim()) {
      setAlertStatus({ ok: false, msg: "Enter your Telegram Chat ID first (get it from @userinfobot)." });
      return;
    }
    setSendingAlert(true);
    try {
      const msg = [
        `<b>PipVault Drawdown Guard</b>`,
        `Account: <b>${active.name}</b>`,
        `Balance: ${money(active.currentBalance)}`,
        `Today P&L: ${money(active.todayPnl)}`,
        `Daily Buffer Remaining: <b>${money(dailyRemaining)}</b> (${fixed(100 - dailyUsedPct, 1)}% left)`,
        `Max Drawdown Floor: ${money(maxDdFloor)}`,
      ].join("\n");

      const res = await fetch("/api/alerts/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatId: chatId.trim(), message: msg }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (data.ok) {
        setAlertStatus({ ok: true, msg: "Telegram drawdown alert sent successfully!" });
      } else {
        setAlertStatus({ ok: false, msg: data.error || "Unable to send Telegram alert." });
      }
    } catch {
      setAlertStatus({ ok: false, msg: "Network error sending alert." });
    } finally {
      setSendingAlert(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Account Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {visibleAccounts.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setSelectedId(a.id)}
              className={`cursor-pointer rounded-[4px] border px-3 py-1.5 text-xs font-medium ${
                a.id === active.id
                  ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[var(--accent-gold-ink)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-body)] hover:border-[var(--accent-gold)]"
              }`}
            >
              {a.name}
            </button>
          ))}
        </div>

        {isPremium || accounts.length < FREE_PROP_LIMIT ? (
          <button
            type="button"
            onClick={() => setShowAdd((s) => !s)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-[4px] border border-[var(--accent-gold)] bg-[var(--bg-panel)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:bg-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)]"
          >
            <Plus size={13} /> {vi ? "Thêm Tài Khoản Quỹ" : "Add Prop Account"}
          </button>
        ) : (
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--accent-gold)] bg-[var(--bg-panel)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:bg-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)]"
          >
            <Lock size={12} /> {vi ? "Premium: Theo Dõi Nhiều Quỹ Song Song" : "Premium: Track Multiple Prop Accounts"}
          </Link>
        )}
      </div>

      {showAdd && (
        <Card>
          <form onSubmit={createAccount} className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <div className="sm:col-span-2">
              <Label htmlFor="p-name">{vi ? "Tên Tài Khoản Quỹ" : "Challenge Name"}</Label>
              <input
                id="p-name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="luxury-input w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-2 text-sm text-[var(--text-primary)] outline-none"
              />
            </div>
            <div>
              <Label htmlFor="p-bal">{vi ? "Vốn Ban Đầu" : "Starting Balance"}</Label>
              <NumberInput id="p-bal" value={newBal} onChange={setNewBal} prefix="$" />
            </div>
            <div>
              <Label htmlFor="p-tgt">{vi ? "Mục Tiêu %" : "Target %"}</Label>
              <NumberInput id="p-tgt" value={newTarget} onChange={setNewTarget} suffix="%" />
            </div>
            <div>
              <Label htmlFor="p-daily">{vi ? "Lỗ Ngày %" : "Daily DD %"}</Label>
              <NumberInput id="p-daily" value={newDaily} onChange={setNewDaily} suffix="%" />
            </div>
            <div>
              <Label htmlFor="p-mode">{vi ? "Loại DD" : "DD Type"}</Label>
              <Select id="p-mode" value={newMode} onChange={(v) => setNewMode(v as DrawdownMode)}>
                <option value="static">Static ({newMaxDd}%)</option>
                <option value="trailing">Trailing ({newMaxDd}%)</option>
              </Select>
            </div>
            <div className="sm:col-span-3 lg:col-span-6 flex items-center gap-2">
              <button
                type="submit"
                className="luxury-btn-gold cursor-pointer rounded-[4px] bg-[var(--accent-gold)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-gold-ink)]"
              >
                {vi ? "Tạo Tài Khoản Quỹ" : "Create Challenge"}
              </button>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="cursor-pointer rounded-[4px] border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-muted)]"
              >
                {vi ? "Hủy" : "Cancel"}
              </button>
            </div>
          </form>
        </Card>
      )}

      {/* Main Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          label={vi ? "Vốn Hiện Tại" : "Current Equity"}
          value={money(active.currentBalance)}
          hint={`${vi ? "Ban đầu" : "Start"}: ${money(active.startingBalance)}`}
        />
        <Stat
          label={vi ? "Lãi / Lỗ Hôm Nay" : "Today's P&L"}
          value={`${active.todayPnl > 0 ? "+" : ""}${money(active.todayPnl)}`}
          tone={active.todayPnl < 0 ? "risk" : "profit"}
          hint={`${vi ? "Hạn mức ngày" : "Daily cap"}: ${money(dailyLimitUsd)}`}
        />
        <Stat
          label={vi ? "Đệm Lỗ Ngày Còn Lại" : "Daily Buffer Left"}
          value={money(dailyRemaining)}
          tone={dangerZone ? "risk" : "profit"}
          hint={vi ? `Còn ${lossesLeftHalfPct} lệnh thua @ 0.5% risk` : `${lossesLeftHalfPct} losses left @ 0.5% risk`}
        />
        <Stat
          label={vi ? "Đệm Drawdown Tổng" : "Max DD Buffer"}
          value={money(overallBuffer)}
          hint={`${vi ? "Sàn" : "Floor"} ${active.ddMode.toUpperCase()}: ${money(maxDdFloor)}`}
        />
      </div>

      {/* Progress Gauges + Session Logger */}
      <div className="grid gap-5 lg:grid-cols-5">
        <Card className="space-y-5 lg:col-span-3">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {vi ? "Chỉ Số Quỹ Trực Tiếp" : "Live Challenge Gauges"} — {active.name}
            </h2>
            {accounts.length > 1 && (
              <button
                type="button"
                onClick={() => deleteAccount(active.id)}
                className="cursor-pointer text-[var(--text-muted)] hover:text-[var(--accent-red)]"
                aria-label="Delete challenge"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>

          {/* Profit Target Bar */}
          <div>
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="font-medium text-[var(--text-primary)]">
                {vi ? "Mục Tiêu Lợi Nhuận" : "Profit Target"} ({active.targetPct}% = {money(targetProfit)})
              </span>
              <span className="font-num font-semibold text-[var(--accent-green)]">
                {money(currentProfit)} ({fixed(targetProgress, 1)}%)
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-[2px] bg-[var(--border-subtle)]">
              <div className="h-full bg-[var(--accent-green)]" style={{ width: `${targetProgress}%` }} />
            </div>
          </div>

          {/* Daily Loss Bar */}
          <div>
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="font-medium text-[var(--text-primary)]">
                {vi ? "Hạn Mức Lỗ Ngày Đã Dùng" : "Daily Loss Used"} ({active.dailyLimitPct}% = {money(dailyLimitUsd)})
              </span>
              <span className={`font-num font-semibold ${dangerZone ? "text-[var(--accent-red)]" : "text-[var(--accent-gold)]"}`}>
                {money(dailyLossUsed)} ({fixed(dailyUsedPct, 1)}%)
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-[2px] bg-[var(--border-subtle)]">
              <div
                className="h-full"
                style={{
                  width: `${dailyUsedPct}%`,
                  backgroundColor: dangerZone ? "var(--accent-red)" : "var(--accent-gold)",
                }}
              />
            </div>
          </div>

          {dangerZone ? (
            <div className="flex items-start gap-2 rounded-[4px] border border-[var(--accent-red)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--accent-red)]">
              <AlertTriangle size={15} className="mt-0.5 shrink-0" />
              <span>
                <strong>{vi ? "Cảnh báo:" : "Warning:"}</strong>{" "}
                {vi
                  ? `Bạn đã dùng ${fixed(dailyUsedPct, 1)}% hạn mức lỗ ngày. Hãy cân nhắc dừng giao dịch hôm nay để bảo vệ tài khoản quỹ.`
                  : `You have consumed ${fixed(dailyUsedPct, 1)}% of your daily loss limit. Consider stopping for the session to protect your funded evaluation.`}
              </span>
            </div>
          ) : (
            <div className="flex items-start gap-2 rounded-[4px] border border-[var(--accent-green)] bg-[var(--bg-canvas)] p-3 text-xs text-[var(--accent-green)]">
              <ShieldCheck size={15} className="mt-0.5 shrink-0" />
              <span>
                {vi
                  ? "Tài khoản đang nằm trong vùng an toàn của giới hạn lỗ ngày & lỗ tổng."
                  : "Account is safely within daily and overall drawdown limits."}
              </span>
            </div>
          )}

          {/* Quick Session P&L Update */}
          <form onSubmit={applySessionPnl} className="flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-end">
            <div className="flex-1">
              <Label htmlFor="sess-pnl">
                {vi
                  ? "Ghi P&L Phiên Giao Dịch (nhập dấu trừ nếu lỗ, VD: -250)"
                  : "Log Trade / Session P&L (use minus for loss, e.g. -250)"}
              </Label>
              <NumberInput id="sess-pnl" value={sessionDelta} onChange={setSessionDelta} prefix="$" allowNegative placeholder="-250 or 500" />
            </div>
            <button
              type="submit"
              className="cursor-pointer rounded-[4px] bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
            >
              {vi ? "Cập Nhật Số Dư" : "Update Balance"}
            </button>
            <button
              type="button"
              onClick={resetDay}
              title="Reset Today's P&L to $0 for a new trading day"
              className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
            >
              <RotateCcw size={13} /> {vi ? "Ngày Mới" : "New Day"}
            </button>
          </form>
        </Card>

        {/* Telegram Risk Alert Card */}
        <Card className="space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
            <h2 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <BellRing size={13} className="text-[var(--accent-gold)]" />{" "}
              {vi ? "Cảnh Báo Rủi Ro Telegram" : "Telegram Risk Alerts"}
            </h2>
            {!isPremium && (
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1 rounded-[3px] border border-[var(--accent-gold)] px-2 py-0.5 text-[10px] font-semibold uppercase text-[var(--accent-gold)]"
              >
                <Lock size={10} /> Premium
              </Link>
            )}
          </div>

          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            {vi
              ? "Nhận cảnh báo tức thì qua Telegram ngay khi mức lỗ ngày vượt 70% hạn mức của quỹ Prop Firm."
              : "Receive an instant Telegram warning whenever your daily drawdown crosses 70% of your prop firm limit."}
          </p>

          <div>
            <Label htmlFor="tg-chat">Telegram Chat ID</Label>
            <input
              id="tg-chat"
              type="text"
              disabled={!isPremium}
              placeholder={vi ? "VD: 123456789 (nhắn /start cho bot để lấy)" : "e.g., 123456789 (send /start to bot)"}
              value={chatId}
              onChange={(e) => setChatId(e.target.value)}
              className="luxury-input font-num w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-2 text-xs text-[var(--text-primary)] outline-none disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          {isPremium ? (
            <button
              type="button"
              onClick={sendTelegramTest}
              disabled={sendingAlert}
              className="luxury-pill w-full cursor-pointer rounded-[4px] border border-[var(--accent-gold)] bg-[var(--bg-canvas)] py-2 text-xs font-semibold text-[var(--accent-gold)] hover:bg-[var(--accent-gold)] hover:text-[var(--accent-gold-ink)] disabled:opacity-50"
            >
              {sendingAlert
                ? vi
                  ? "Đang gửi..."
                  : "Sending..."
                : vi
                  ? "Gửi Cảnh Báo Thử Nghiệm"
                  : "Send Test Drawdown Alert"}
            </button>
          ) : (
            <Link
              href="/pricing"
              className="luxury-btn-gold flex w-full items-center justify-center gap-1.5 rounded-[4px] bg-[var(--accent-gold)] py-2 text-xs font-semibold text-[var(--accent-gold-ink)] hover:bg-[var(--accent-gold-hover)]"
            >
              <Lock size={12} />
              {vi ? "Nâng Cấp Premium Để Bật Cảnh Báo Telegram" : "Upgrade to Premium to Unlock Telegram Alerts"}
            </Link>
          )}

          {alertStatus && (
            <div
              className={`rounded-[4px] border bg-[var(--bg-canvas)] p-2.5 text-xs ${
                alertStatus.ok
                  ? "border-[var(--accent-green)] text-[var(--accent-green)]"
                  : "border-[var(--accent-red)] text-[var(--accent-red)]"
              }`}
            >
              {alertStatus.msg}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
