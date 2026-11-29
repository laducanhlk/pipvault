/**
 * Lightweight, zero-dependency Supabase PostgREST helper (server-side only).
 * Returns null / false gracefully if SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not set,
 * so the app never crashes during local development or build.
 */

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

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

export async function getUserPlanFromDb(email: string): Promise<"standard" | "pro" | "premium"> {
  if (!isSupabaseConfigured) return "standard";
  try {
    const res = await sbFetch(`pipvault_users?email=eq.${encodeURIComponent(email.toLowerCase())}&select=plan`);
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
  billingCycle = "monthly",
): Promise<boolean> {
  if (!isSupabaseConfigured) return false;
  try {
    const res = await sbFetch("pipvault_users", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify({
        email: email.toLowerCase(),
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
  try {
    const res = await sbFetch(
      `pipvault_trades?user_email=eq.${encodeURIComponent(email.toLowerCase())}&select=data&order=created_at.desc`,
    );
    if (!res || !res.ok) return null;
    const rows = (await res.json()) as { data: T }[];
    return rows.map((r) => r.data);
  } catch {
    return null;
  }
}

export async function upsertTradeInDb(email: string, id: string, data: unknown): Promise<boolean> {
  if (!isSupabaseConfigured) return false;
  try {
    const res = await sbFetch("pipvault_trades", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates" },
      body: JSON.stringify({
        id,
        user_email: email.toLowerCase(),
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
  try {
    const res = await sbFetch(
      `pipvault_trades?id=eq.${encodeURIComponent(id)}&user_email=eq.${encodeURIComponent(email.toLowerCase())}`,
      { method: "DELETE" },
    );
    return Boolean(res && res.ok);
  } catch {
    return false;
  }
}
