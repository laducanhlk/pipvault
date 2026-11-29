import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";

function VisualFrame({
  eyebrow,
  title,
  caption,
  children,
}: {
  eyebrow: string;
  title: string;
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="not-prose my-7 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
      <div className="luxury-shimmer-line h-[2px] w-full" />
      <div className="relative px-4 pt-4 pb-3 sm:px-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold)]">
            <Sparkles size={11} className="luxury-sparkle" />
            {eyebrow}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)] luxury-sparkle-delay" />
        </div>
        <div className="font-serif mt-1 text-base font-semibold text-[var(--text-primary)]">{title}</div>
      </div>
      <div className="border-y border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-5 sm:px-6">{children}</div>
      {caption && (
        <figcaption className="px-4 py-2.5 text-[11px] text-[var(--text-muted)] sm:px-5">{caption}</figcaption>
      )}
    </figure>
  );
}

/** Visual 1: Drawdown Asymmetry (Home Position Size Guide & 1% Risk Rule) */
export function DrawdownAsymmetryVisual() {
  const bars = [
    { dd: "−10%", rec: "+11.1%", ddW: 16, recW: 18, safe: true },
    { dd: "−20%", rec: "+25.0%", ddW: 28, recW: 34, safe: true },
    { dd: "−30%", rec: "+42.9%", ddW: 40, recW: 52, safe: false },
    { dd: "−50%", rec: "+100.0%", ddW: 62, recW: 100, safe: false },
  ];
  return (
    <VisualFrame
      eyebrow="Visual Proof · Capital Preservation"
      title="Why Deep Drawdowns Are Exponentially Harder to Recover"
      caption="Losing 50% of your account requires a +100% return just to get back to breakeven. Keeping risk at 0.5%–1% keeps you in the green recovery zone."
    >
      <div className="space-y-3">
        {bars.map((b) => (
          <div key={b.dd} className="grid grid-cols-12 items-center gap-2 text-xs">
            <div className="font-num col-span-2 font-semibold text-[var(--accent-red)]">{b.dd}</div>
            <div className="col-span-7 space-y-1">
              <div className="h-2 overflow-hidden rounded-[2px] bg-[var(--border-subtle)]">
                <div className="h-full bg-[var(--accent-red)]/80" style={{ width: `${b.ddW}%` }} />
              </div>
              <div className="h-2 overflow-hidden rounded-[2px] bg-[var(--border-subtle)]">
                <div
                  className="h-full"
                  style={{
                    width: `${b.recW}%`,
                    backgroundColor: b.safe ? "var(--accent-green)" : "var(--accent-gold)",
                  }}
                />
              </div>
            </div>
            <div className="font-num col-span-3 text-right font-semibold text-[var(--text-primary)]">
              {b.rec} <span className="hidden text-[10px] font-normal text-[var(--text-muted)] sm:inline">needed</span>
            </div>
          </div>
        ))}
      </div>
    </VisualFrame>
  );
}

/** Visual 2: Standard / Mini / Micro Lot Tier Cards */
export function LotScaleVisual() {
  const tiers = [
    { name: "Standard Lot", vol: "1.00", units: "100,000 units · 100 oz Gold", pip: "$10.00 / pip", pct: 100 },
    { name: "Mini Lot", vol: "0.10", units: "10,000 units · 10 oz Gold", pip: "$1.00 / pip", pct: 55 },
    { name: "Micro Lot", vol: "0.01", units: "1,000 units · 1 oz Gold", pip: "$0.10 / pip", pct: 25 },
  ];
  return (
    <VisualFrame
      eyebrow="Contract Architecture"
      title="Standard, Mini & Micro Lot Exposure Scale"
      caption="Every 0.10 step reduces pip value and exposure by 10x. Always round down to your broker's minimum lot step."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.name}
            className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t.name}
              </span>
              <span className="font-num text-xs font-bold text-[var(--accent-gold)]">{t.vol}</span>
            </div>
            <div className="font-num mt-2 text-lg font-bold text-[var(--text-primary)]">{t.pip}</div>
            <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{t.units}</div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-[2px] bg-[var(--border-subtle)]">
              <div className="h-full bg-[var(--accent-gold)]" style={{ width: `${t.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </VisualFrame>
  );
}

/** Visual 3: Gold (XAU/USD) Pip & Point Ruler */
export function GoldPipVisual() {
  return (
    <VisualFrame
      eyebrow="Precious Metals Precision · XAU/USD"
      title="Gold Price Move: Points vs. Pips vs. Dollars (1.00 Standard Lot = 100 oz)"
      caption="On a standard 100-oz gold contract, a $1.00 move equals 10 pips (100 points) and changes P&L by exactly $100."
    >
      <svg viewBox="0 0 640 150" className="h-auto w-full" role="img" aria-label="XAUUSD Gold pip ruler diagram">
        {/* Stylized Gold Bar Emblem */}
        <rect x="16" y="18" width="120" height="54" rx="4" fill="var(--bg-panel)" stroke="var(--accent-gold)" strokeWidth="1.5" />
        <text x="76" y="42" textAnchor="middle" fill="var(--accent-gold)" fontSize="13" fontWeight="700" fontFamily="monospace">
          XAU / USD
        </text>
        <text x="76" y="59" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="sans-serif">
          1.00 Lot = 100 oz
        </text>

        {/* Three Step Scale */}
        {[
          { x: 164, title: "$0.01 Move", sub: "1 Point", val: "$1 / lot" },
          { x: 322, title: "$0.10 Move", sub: "1 Pip (10 pts)", val: "$10 / lot", gold: true },
          { x: 480, title: "$1.00 Move", sub: "10 Pips (100 pts)", val: "$100 / lot" },
        ].map((box) => (
          <g key={box.title}>
            <rect
              x={box.x}
              y="18"
              width="142"
              height="112"
              rx="4"
              fill="var(--bg-panel)"
              stroke={box.gold ? "var(--accent-gold)" : "var(--border-subtle)"}
              strokeWidth={box.gold ? "1.6" : "1"}
            />
            <text
              x={box.x + 71}
              y="46"
              textAnchor="middle"
              fill={box.gold ? "var(--accent-gold)" : "var(--text-primary)"}
              fontSize="13"
              fontWeight="700"
              fontFamily="monospace"
            >
              {box.title}
            </text>
            <text x={box.x + 71} y="68" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontFamily="sans-serif">
              {box.sub}
            </text>
            <line x1={box.x + 18} y1="84" x2={box.x + 124} y2="84" stroke="var(--border-subtle)" strokeWidth="1" />
            <text
              x={box.x + 71}
              y="110"
              textAnchor="middle"
              fill="var(--accent-green)"
              fontSize="14"
              fontWeight="700"
              fontFamily="monospace"
            >
              {box.val}
            </text>
          </g>
        ))}

        {/* Connecting Arrows */}
        <path d="M136 45 H160" stroke="var(--accent-gold)" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="76" y="106" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="sans-serif">
          Quote: 2,350.45
        </text>
        <text x="76" y="122" textAnchor="middle" fill="var(--accent-gold)" fontSize="10" fontFamily="monospace">
          2nd decimal = 1 pt
        </text>
      </svg>
    </VisualFrame>
  );
}

/** Visual 4: Compounding vs Partial Profit Vault */
export function CompoundingVaultVisual() {
  return (
    <VisualFrame
      eyebrow="Geometric Growth & Vaulting"
      title="Full Reinvestment vs. 50% Profit Withdrawal After a −20% Drawdown"
      caption="Banking half of your monthly gains removes profit from market exposure, leaving total net wealth ahead after a sharp drawdown."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            100% Reinvested (All Capital Exposed)
          </div>
          <div className="font-num mt-2 text-2xl font-bold text-[var(--text-primary)]">$10,145.94</div>
          <div className="mt-1 text-xs text-[var(--text-muted)]">
            $12,682.42 peak → −20% drawdown · $0 banked
          </div>
          <div className="mt-3 flex h-2 overflow-hidden rounded-[2px] bg-[var(--border-subtle)]">
            <div className="w-full bg-[var(--text-muted)]" />
          </div>
        </div>

        <div className="rounded-[4px] border border-[var(--accent-gold)]/70 bg-[var(--bg-panel)] p-4">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-gold)]">
            50% Reinvested + 50% Banked Vault
          </div>
          <div className="font-num mt-2 text-2xl font-bold text-[var(--accent-green)]">$10,282.85</div>
          <div className="mt-1 text-xs text-[var(--text-muted)]">
            $9,014.60 trading balance + <strong className="text-[var(--accent-gold)]">$1,268.25</strong> locked profit
          </div>
          <div className="mt-3 flex h-2 overflow-hidden rounded-[2px] bg-[var(--border-subtle)]">
            <div className="w-[87%] bg-[var(--accent-green)]" />
            <div className="w-[13%] bg-[var(--accent-gold)]" />
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}

/** Visual 5: Prop Firm Static vs Trailing Drawdown */
export function PropDrawdownVisual() {
  return (
    <VisualFrame
      eyebrow="Prop Firm Risk Architecture"
      title="Daily Loss Budget (5%) & Static vs. Trailing Floor"
      caption="Risking 0.5% per trade gives you a 10-trade cushion inside a 5% daily limit — versus only 2 losses at 2% risk."
    >
      <div className="space-y-4">
        <div>
          <div className="mb-1.5 flex justify-between text-xs">
            <span className="font-medium text-[var(--text-primary)]">0.5% Risk / Trade (Recommended Prop Budget)</span>
            <span className="font-num text-[var(--accent-green)]">10 losses to −5% daily cap</span>
          </div>
          <div className="grid grid-cols-10 gap-1">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="h-3 rounded-[2px] border border-[var(--accent-green)]/40 bg-[var(--accent-green)]/25"
              />
            ))}
          </div>
        </div>
        <div>
          <div className="mb-1.5 flex justify-between text-xs">
            <span className="font-medium text-[var(--text-primary)]">2.0% Risk / Trade (High Breach Risk)</span>
            <span className="font-num text-[var(--accent-red)]">2.5 losses to −5% daily cap</span>
          </div>
          <div className="grid grid-cols-10 gap-1">
            <div className="col-span-4 h-3 rounded-[2px] bg-[var(--accent-red)]/70" />
            <div className="col-span-4 h-3 rounded-[2px] bg-[var(--accent-red)]/70" />
            <div className="col-span-2 h-3 rounded-[2px] bg-[var(--accent-red)]" />
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}

/** Visual 6: Risk-to-Reward vs Breakeven Win Rate Curve */
export function ExpectancyMatrixVisual() {
  const pts = [
    { rr: "1 : 1", wr: "50.0%", h: 50 },
    { rr: "1 : 1.5", wr: "40.0%", h: 40 },
    { rr: "1 : 2", wr: "33.3%", h: 33 },
    { rr: "1 : 3", wr: "25.0%", h: 25 },
    { rr: "1 : 4", wr: "20.0%", h: 20 },
  ];
  return (
    <VisualFrame
      eyebrow="Quantitative Edge"
      title="Breakeven Win Rate Drops Sharply as R:R Improves"
      caption="Formula: Breakeven Win Rate = 1 ÷ (1 + R:R). At 1:3 you can lose 7 out of 10 trades and still finish profitable."
    >
      <div className="grid grid-cols-5 items-end gap-2 pt-2">
        {pts.map((p) => (
          <div key={p.rr} className="flex flex-col items-center gap-1.5">
            <span className="font-num text-xs font-bold text-[var(--accent-gold)]">{p.wr}</span>
            <div className="flex h-24 w-full items-end rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-1">
              <div
                className="w-full rounded-[2px] bg-[var(--accent-gold)]/85"
                style={{ height: `${p.h * 1.7}%` }}
              />
            </div>
            <span className="font-num text-[11px] font-medium text-[var(--text-secondary)]">{p.rr}</span>
          </div>
        ))}
      </div>
    </VisualFrame>
  );
}

/** Compact decorative SVG cover banners for the /guides hub cards */
export function GuideCardArt({ slug }: { slug: string }) {
  if (slug === "one-percent-risk-rule") {
    return (
      <svg viewBox="0 0 320 90" className="h-24 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C9A648" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0E9F6E" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <rect width="320" height="90" fill="url(#g1)" />
        <path d="M18 70 Q80 62 135 52 T245 28 L302 18" fill="none" stroke="#C9A648" strokeWidth="2.2" />
        <path d="M18 70 Q95 76 175 78 T302 82" fill="none" stroke="#E04F5F" strokeWidth="1.4" strokeDasharray="4 4" />
        <circle cx="302" cy="18" r="3.5" fill="#C9A648" />
        <text x="18" y="24" fill="#C9A648" fontSize="11" fontWeight="700" fontFamily="monospace">
          1.0% CAP · SURVIVAL CURVE
        </text>
      </svg>
    );
  }
  if (slug === "xauusd-gold-pips-lot-size") {
    return (
      <svg viewBox="0 0 320 90" className="h-24 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C9A648" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#C9A648" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        <rect width="320" height="90" fill="url(#g2)" />
        <polygon points="225,22 285,22 298,66 212,66" fill="none" stroke="#C9A648" strokeWidth="1.6" />
        <polygon points="233,30 277,30 286,58 224,58" fill="#C9A648" fillOpacity="0.16" />
        <text x="255" y="48" textAnchor="middle" fill="#C9A648" fontSize="10" fontWeight="700" fontFamily="monospace">
          999.9
        </text>
        <text x="18" y="34" fill="#C9A648" fontSize="12" fontWeight="700" fontFamily="monospace">
          XAU / USD
        </text>
        <text x="18" y="54" fill="#A6A39B" fontSize="10" fontFamily="monospace">
          1 PIP = $0.10 · $10 / LOT
        </text>
      </svg>
    );
  }
  if (slug === "prop-firm-drawdown-limits") {
    return (
      <svg viewBox="0 0 320 90" className="h-24 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0E9F6E" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#C9A648" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <rect width="320" height="90" fill="url(#g3)" />
        <line x1="18" y1="68" x2="302" y2="68" stroke="#E04F5F" strokeWidth="1.4" strokeDasharray="4 3" />
        <polyline points="18,46 72,38 118,54 176,30 232,42 302,20" fill="none" stroke="#0E9F6E" strokeWidth="2.2" />
        <circle cx="302" cy="20" r="3.5" fill="#0E9F6E" />
        <text x="18" y="22" fill="#C9A648" fontSize="10" fontWeight="700" fontFamily="monospace">
          MAX DAILY −5% · MAX DD −10%
        </text>
      </svg>
    );
  }
  if (slug === "forex-trading-sessions-volatility") {
    return (
      <svg viewBox="0 0 320 90" className="h-24 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="g5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C9A648" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0E9F6E" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <rect width="320" height="90" fill="url(#g5)" />
        <rect x="18" y="54" width="76" height="10" rx="2" fill="#747782" fillOpacity="0.55" />
        <rect x="98" y="42" width="112" height="10" rx="2" fill="#C9A648" fillOpacity="0.8" />
        <rect x="158" y="54" width="144" height="10" rx="2" fill="#0E9F6E" fillOpacity="0.85" />
        <rect x="158" y="34" width="52" height="36" rx="2" fill="#C9A648" fillOpacity="0.16" stroke="#C9A648" strokeDasharray="3 2" />
        <text x="18" y="24" fill="#C9A648" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          LONDON · NY OVERLAP PEAK
        </text>
      </svg>
    );
  }
  if (slug === "forex-compounding-strategy") {
    return (
      <svg viewBox="0 0 320 90" className="h-24 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="g6" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#0E9F6E" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#C9A648" stopOpacity="0.28" />
          </linearGradient>
        </defs>
        <rect width="320" height="90" fill="url(#g6)" />
        <path d="M18 74 C95 72, 165 62, 230 38 T302 14" fill="none" stroke="#C9A648" strokeWidth="2.4" />
        <path d="M18 74 L302 52" fill="none" stroke="#747782" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="302" cy="14" r="3.5" fill="#0E9F6E" />
        <text x="18" y="24" fill="#C9A648" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          5%–8% / MO · EXPONENTIAL CURVE
        </text>
      </svg>
    );
  }
  if (slug === "trading-journal-analytics-guide") {
    return (
      <svg viewBox="0 0 320 90" className="h-24 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="g7" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0E9F6E" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#C9A648" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <rect width="320" height="90" fill="url(#g7)" />
        <rect x="24" y="48" width="24" height="24" rx="2" fill="#0E9F6E" fillOpacity="0.8" />
        <rect x="56" y="58" width="24" height="14" rx="2" fill="#E04F5F" fillOpacity="0.75" />
        <rect x="88" y="38" width="24" height="34" rx="2" fill="#0E9F6E" fillOpacity="0.85" />
        <rect x="120" y="30" width="24" height="42" rx="2" fill="#C9A648" fillOpacity="0.9" />
        <rect x="152" y="54" width="24" height="18" rx="2" fill="#E04F5F" fillOpacity="0.7" />
        <rect x="184" y="22" width="24" height="50" rx="2" fill="#0E9F6E" fillOpacity="0.9" />
        <text x="18" y="20" fill="#C9A648" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          R-MULTIPLE AUDIT · +2.4R EDGE
        </text>
      </svg>
    );
  }
  if (slug === "spread-slippage-hidden-costs") {
    return (
      <svg viewBox="0 0 320 90" className="h-24 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="g8" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E04F5F" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#C9A648" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <rect width="320" height="90" fill="url(#g8)" />
        <line x1="18" y1="42" x2="302" y2="42" stroke="#0E9F6E" strokeWidth="1.8" />
        <line x1="18" y1="58" x2="302" y2="58" stroke="#E04F5F" strokeWidth="1.8" />
        <rect x="18" y="42" width="284" height="16" fill="#C9A648" fillOpacity="0.14" />
        <text x="18" y="24" fill="#C9A648" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          BID / ASK SPREAD · NET R:R IMPACT
        </text>
      </svg>
    );
  }
  if (slug === "trading-psychology-revenge-trading") {
    return (
      <svg viewBox="0 0 320 90" className="h-24 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="g9" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C9A648" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#E04F5F" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <rect width="320" height="90" fill="url(#g9)" />
        <polyline points="18,45 78,45 104,64 134,64 166,42 222,42 302,26" fill="none" stroke="#C9A648" strokeWidth="2.2" />
        <line x1="18" y1="68" x2="302" y2="68" stroke="#E04F5F" strokeWidth="1.3" strokeDasharray="4 3" />
        <circle cx="104" cy="64" r="3.5" fill="#E04F5F" />
        <circle cx="302" cy="26" r="3.5" fill="#0E9F6E" />
        <text x="18" y="22" fill="#C9A648" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          CIRCUIT BREAKER · TILT SHIELD
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 90" className="h-24 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="g4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C9A648" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#0E9F6E" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <rect width="320" height="90" fill="url(#g4)" />
      <rect x="18" y="50" width="76" height="14" rx="2" fill="#E04F5F" fillOpacity="0.75" />
      <rect x="98" y="50" width="204" height="14" rx="2" fill="#0E9F6E" fillOpacity="0.85" />
      <text x="18" y="34" fill="#C9A648" fontSize="11" fontWeight="700" fontFamily="monospace">
        1 : 2.50 R:R · 28.6% BREAKEVEN
      </text>
    </svg>
  );
}
