export type TradeOutcome = "open" | "win" | "loss" | "breakeven";
export type TradeSide = "long" | "short";

export type JournalTrade = {
  id: string;
  createdAt: string; // ISO date
  instrument: string;
  side: TradeSide;
  lots: number;
  stopLossPips: number;
  riskAmount: number;
  currencySymbol: string;
  outcome: TradeOutcome;
  rMultiple: number; // e.g., +2.0 for 2R win, -1.0 for stop-out, 0 for open/BE
  pnl: number;
  notes: string;
};

export const FREE_JOURNAL_LIMIT = 5;

export const journalKey = (email?: string | null) =>
  email ? `pipvault_journal_${email.toLowerCase()}` : "pipvault_journal_guest";

export function loadJournal(email?: string | null): JournalTrade[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(journalKey(email));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as JournalTrade[]) : [];
  } catch {
    return [];
  }
}

export function saveJournal(trades: JournalTrade[], email?: string | null): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(journalKey(email), JSON.stringify(trades));
}

export function appendJournalTrade(
  trade: Omit<JournalTrade, "id" | "createdAt">,
  email?: string | null,
  isPro = false,
): { ok: boolean; limitReached?: boolean; trades: JournalTrade[] } {
  const existing = loadJournal(email);
  if (!isPro && existing.length >= FREE_JOURNAL_LIMIT) {
    return { ok: false, limitReached: true, trades: existing };
  }
  const entry: JournalTrade = {
    ...trade,
    id: `trd_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };
  const next = [entry, ...existing];
  saveJournal(next, email);
  return { ok: true, trades: next };
}
