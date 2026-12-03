import Link from "next/link";

export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300 ease-out group-hover:scale-[1.05] group-hover:drop-shadow-[0_0_10px_rgba(201,166,72,0.35)]"
    >
      <title>PipVault</title>
      {/* Four rotational vault tumblers (theme-adaptive ivory on dark / obsidian on light) */}
      <path fill="var(--text-primary)" d="M60 28H116V68H68V116H28V60L60 28Z" />
      <path fill="var(--text-primary)" d="M140 28H196L228 60V116H188V68H140V28Z" />
      <path fill="var(--text-primary)" d="M228 140V196L196 228H140V188H188V140H228Z" />
      <path fill="var(--text-primary)" d="M116 228H60L28 196V140H68V188H116V228Z" />
      {/* Central calibrated precision Pip diamond in Champagne Gold */}
      <path
        fill="var(--accent-gold)"
        d="M128 94L162 128L128 162L94 128L128 94Z"
        className="origin-center transition-transform duration-300 ease-out group-hover:scale-110"
      />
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
      <BrandMark size={compact ? 26 : 32} />
      <div className="flex flex-col leading-none">
        <span className="font-serif text-[17px] font-semibold tracking-[0.09em] text-[var(--text-primary)]">
          PIP<span className="text-[var(--accent-gold)]">VAULT</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[8.5px] font-semibold uppercase tracking-[0.26em] text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-secondary)]">
            Capital Risk Desk
          </span>
        )}
      </div>
    </Link>
  );
}
