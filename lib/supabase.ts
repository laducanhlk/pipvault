/**
 * Lightweight, zero-dependency Supabase PostgREST helper (server-side only).
 *
 * SQL Injection & PostgREST Filter Injection Defenses:
 * 1. Zero raw SQL concatenation — all queries go through Supabase PostgREST parameterized queries.
 * 2. Strict allow-list validation on every identifier (email, id, plan, billingCycle) at the DAL layer
 *    to block PostgREST operator/filter injection (e.g., `,`, `(`, `)`, `*`, `--`, `;`, quotes).
 * 3. Returns null / false gracefully if SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is unset.
 */

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

const SAFE_EMAIL_RE = /^[a-z0-9._%+-]{1,64}@[a-z0-9.-]{1,180}\.[a-z]{2,24}$/;
const SAFE_ID_RE = /^[a-zA-Z0-9_-]{4,64}$/;
const ALLOWED_PLANS = new Set(["standard", "pro", "premium"] as const);
const ALLOWED_CYCLES = new Set(["monthly", "annual"] as const);

function normalizeEmail(raw: string): string | null {
  const clean = raw.trim().toLowerCase();
  if (!SAFE_EMAIL_RE.test(clean)) return null;
  return clean;
}

function normalizeId(raw: string): string | null {
  const clean = raw.trim();
  if (!SAFE_ID_RE.test(clean)) return null;
  return clean;
}

async function sbFetch(path: string, init?: RequestInit) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  const res = await fetch(`${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });
  return res;
}

function isAdminPremiumEmail(safeEmail: string): boolean {
  const raw = process.env.ADMIN_PREMIUM_EMAILS || "";
  if (!raw.trim()) return false;
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
    .includes(safeEmail);
}

export async function getUserPlanFromDb(email: string): Promise<"standard" | "pro" | "premium"> {
  const safeEmail = normalizeEmail(email);
  if (!safeEmail) return "standard";
  if (isAdminPremiumEmail(safeEmail)) return "premium";
  if (!isSupabaseConfigured) return "standard";
  try {
    const params = new URLSearchParams({
      email: `eq.${safeEmail}`,
      select: "plan",
      limit: "1",
    });
    const res = await sbFetch(`pipvault_users?${params.toString()}`);
    if (!res || !res.ok) return "standard";
    const rows = (await res.json()) as { plan?: string }[];
    const p = rows[0]?.plan;
    if (p === "pro" || p === "premium") return p;
    return "standard";
  } catch {
    return "standard";
  }
}

export async function upsertUserPlanInDb(
  email: string,
  plan: "standard" | "pro" | "premium",
  billingCycle: "monthly" | "annual" = "monthly",
): Promise<boolean> {
  if (!isSupabaseConfigured) return false;
  const safeEmail = normalizeEmail(email);
  if (!safeEmail || !ALLOWED_PLANS.has(plan) || !ALLOWED_CYCLES.has(billingCycle)) return false;
  try {
    const res = await sbFetch("pipvault_users", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify({
        email: safeEmail,
        plan,
        billing_cycle: billingCycle,
        updated_at: new Date().toISOString(),
      }),
    });
    return Boolean(res && res.ok);
  } catch {
    return false;
  }
}

export async function getTradesFromDb<T>(email: string): Promise<T[] | null> {
  if (!isSupabaseConfigured) return null;
  const safeEmail = normalizeEmail(email);
  if (!safeEmail) return [];
  try {
    const params = new URLSearchParams({
      user_email: `eq.${safeEmail}`,
      select: "data",
      order: "created_at.desc",
      limit: "500",
    });
    const res = await sbFetch(`pipvault_trades?${params.toString()}`);
    if (!res || !res.ok) return null;
    const rows = (await res.json()) as { data: T }[];
    return rows.map((r) => r.data);
  } catch {
    return null;
  }
}

export async function upsertTradeInDb(email: string, id: string, data: unknown): Promise<boolean> {
  if (!isSupabaseConfigured) return false;
  const safeEmail = normalizeEmail(email);
  const safeId = normalizeId(id);
  if (!safeEmail || !safeId) return false;
  try {
    const res = await sbFetch("pipvault_trades", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify({
        id: safeId,
        user_email: safeEmail,
        data,
        created_at: new Date().toISOString(),
      }),
    });
    return Boolean(res && res.ok);
  } catch {
    return false;
  }
}

export async function deleteTradeInDb(email: string, id: string): Promise<boolean> {
  if (!isSupabaseConfigured) return false;
  const safeEmail = normalizeEmail(email);
  const safeId = normalizeId(id);
  if (!safeEmail || !safeId) return false;
  try {
    const params = new URLSearchParams({
      id: `eq.${safeId}`,
      user_email: `eq.${safeEmail}`,
    });
    const res = await sbFetch(`pipvault_trades?${params.toString()}`, { method: "DELETE" });
    return Boolean(res && res.ok);
  } catch {
    return false;
  }
}
