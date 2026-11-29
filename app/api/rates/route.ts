import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security";

type RatesPayload = {
  EURUSD: number;
  GBPUSD: number;
  USDJPY: number;
  USDVND: number;
  jpyPipValueUSD: number;
  updatedAt: string;
  live: boolean;
};

const FALLBACK: RatesPayload = {
  EURUSD: 1.08,
  GBPUSD: 1.27,
  USDJPY: 147.06,
  USDVND: 25400,
  jpyPipValueUSD: 6.8,
  updatedAt: new Date().toISOString(),
  live: false,
};

/**
 * Fetches live USD base rates (EUR, GBP, JPY, VND) from open.er-api.com (no API key required),
 * cached for 5 minutes. Falls back gracefully if upstream is unreachable.
 */
export async function GET(req: NextRequest) {
  const limited = checkRateLimit(req, "api:rates", 30, 60_000);
  if (limited) return limited;

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      next: { revalidate: 300 },
    });
    if (!res.ok) return NextResponse.json(FALLBACK);

    const data = (await res.json()) as {
      rates?: { EUR?: number; GBP?: number; JPY?: number; VND?: number };
      time_last_update_utc?: string;
    };
    const eur = data.rates?.EUR;
    const gbp = data.rates?.GBP;
    const jpy = data.rates?.JPY;
    const vnd = data.rates?.VND;

    if (!eur || !gbp || !jpy) return NextResponse.json(FALLBACK);

    const EURUSD = Number((1 / eur).toFixed(4));
    const GBPUSD = Number((1 / gbp).toFixed(4));
    const USDJPY = Number(jpy.toFixed(2));
    const USDVND = vnd ? Math.round(vnd) : 25400;
    const jpyPipValueUSD = Number((1000 / USDJPY).toFixed(2));

    const payload: RatesPayload = {
      EURUSD,
      GBPUSD,
      USDJPY,
      USDVND,
      jpyPipValueUSD,
      updatedAt: data.time_last_update_utc || new Date().toISOString(),
      live: true,
    };
    return NextResponse.json(payload);
  } catch {
    return NextResponse.json(FALLBACK);
  }
}
