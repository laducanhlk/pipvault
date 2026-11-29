import Link from "next/link";

export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Outer chamfered vault frame */}
      <path
        d="M10 2H26L34 10V26L26 34H10L2 26V10L10 2Z"
        fill="var(--bg-canvas)"
        stroke="var(--accent-gold)"
        strokeWidth="1.5"
      />
      {/* Inner hairline octagon */}
      <path
        d="M11.8 5.5H24.2L30.5 11.8V24.2L24.2 30.5H11.8L5.5 24.2V11.8L11.8 5.5Z"
        stroke="var(--accent-gold)"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      {/* Ascending precision equity/vault monogram */}
      <path
        d="M11 23L15.5 17.5L19.5 20L25 12.5"
        stroke="var(--accent-gold)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="12.5" r="1.75" fill="var(--accent-gold)" />
    </svg>
  );
}

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="PipVault Home"
      className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
    >
      <BrandMark size={compact ? 26 : 30} />
      <div className="flex flex-col leading-none">
        <span className="font-serif text-[17px] font-semibold tracking-[0.06em] text-[var(--text-primary)]">
          PIP<span className="text-[var(--accent-gold)]">VAULT</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.22em] text-[var(--text-muted)]">
            Capital Risk Desk
          </span>
        )}
      </div>
    </Link>
  );
}
