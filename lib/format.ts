export type Currency = "USD" | "EUR" | "GBP" | "VND";

export const CURRENCY_SYMBOL: Record<Currency, string> = { USD: "$", EUR: "€", GBP: "£", VND: "₫" };

/** Parse a user-typed string into a finite number (0 if empty/invalid/partial like "." or "-"). */
export const num = (v: string): number => {
  const cleaned = v.trim();
  if (!cleaned || cleaned === "." || cleaned === "-" || cleaned === "-.") return 0;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
};

/** Parse a user-typed string into a non-negative finite number (clamps negative/invalid to 0). */
export const nonNeg = (v: string): number => Math.max(0, num(v));

/** Format a number as currency safely, guarding against NaN/Infinity and -0. Uses 0 decimals for VND. */
export const money = (v: number, symbol = "$", digits?: number): string => {
  const d = digits ?? (symbol === "₫" ? 0 : 2);
  if (!Number.isFinite(v)) return symbol === "₫" ? "0₫" : `${symbol}${(0).toFixed(d)}`;
  const normalized = Object.is(v, -0) || Math.abs(v) < 1e-12 ? 0 : v;
  const formatted = Math.abs(normalized).toLocaleString("en-US", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
  if (symbol === "₫") {
    return `${normalized < 0 ? "-" : ""}${formatted}₫`;
  }
  return `${normalized < 0 ? "-" : ""}${symbol}${formatted}`;
};

/** Format a number with fixed decimals safely, guarding against NaN/Infinity and -0. */
export const fixed = (v: number, digits = 2): string => {
  if (!Number.isFinite(v)) return (0).toFixed(digits);
  const normalized = Object.is(v, -0) || Math.abs(v) < 1e-12 ? 0 : v;
  return normalized.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
};
