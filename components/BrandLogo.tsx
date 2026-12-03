import Link from "next/link";
import { useId } from "react";

export function BrandMark({ size = 32 }: { size?: number }) {
  const uid = useId().replace(/:/g, "");
  const goldGrad = `pv-gold-${uid}`;
  const goldBright = `pv-bright-${uid}`;
  const bgGrad = `pv-bg-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-300 ease-out group-hover:scale-[1.05] group-hover:drop-shadow-[0_0_10px_rgba(201,166,72,0.4)]"
    >
      <defs>
        <linearGradient id={bgGrad} x1="6" y1="3" x2="34" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#171C26" />
          <stop offset="100%" stopColor="#07090C" />
        </linearGradient>
        <linearGradient id={goldGrad} x1="6" y1="4" x2="34" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3DF9E" />
          <stop offset="48%" stopColor="#C9A648" />
          <stop offset="100%" stopColor="#8E6C1E" />
        </linearGradient>
        <linearGradient id={goldBright} x1="12" y1="12" x2="29" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0BD" />
          <stop offset="55%" stopColor="#DAB95C" />
          <stop offset="100%" stopColor="#B89132" />
        </linearGradient>
      </defs>

      {/* Outer precision vault shield */}
      <path
        d="M20 2.5L34.5 9.2V22.4C34.5 29.8 28.4 34.8 20 37.5C11.6 34.8 5.5 29.8 5.5 22.4V9.2L20 2.5Z"
        fill={`url(#${bgGrad})`}
        stroke={`url(#${goldGrad})`}
        strokeWidth="1.65"
      />

      {/* Inner architectural hairline bevel */}
      <path
        d="M20 5.4L31.8 10.9V22C31.8 27.9 26.8 32 20 34.3C13.2 32 8.2 27.9 8.2 22V10.9L20 5.4Z"
        stroke={`url(#${goldGrad})`}
        strokeOpacity="0.28"
        strokeWidth="0.9"
      />

      {/* Architectural "P" monogram */}
      <path
        d="M12.6 27.2V12.8H18.9C21.6 12.8 23.4 14.3 23.4 16.7C23.4 19.1 21.6 20.6 18.9 20.6H15.4"
        stroke={`url(#${goldBright})`}
        strokeWidth="2.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Interlocking ascending "V" vault vector */}
      <path
        d="M17.8 19.4L21.9 27.3L27.7 15.2"
        stroke={`url(#${goldBright})`}
        strokeWidth="2.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Precision Pip diamond crest */}
      <path d="M27.7 10.2L29.5 12L27.7 13.8L25.9 12L27.7 10.2Z" fill="#F6E2A1" />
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
      <BrandMark size={compact ? 28 : 34} />
      <div className="flex flex-col leading-none">
        <span className="font-serif text-[17px] font-semibold tracking-[0.09em] text-[var(--text-primary)] transition-colors">
          PIP
          <span className="bg-gradient-to-r from-[#E6C76B] via-[var(--accent-gold)] to-[#A68025] bg-clip-text text-transparent">
            VAULT
          </span>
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
