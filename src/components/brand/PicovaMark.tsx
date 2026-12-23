import { useId } from "react";
import { cn } from "@/lib/utils";

interface PicovaMarkProps {
  className?: string;
  size?: number;
}

/**
 * Vector emblem faithful to the official Picova Tech 4-piece geometric P logo,
 * engineered for crisp rendering on dark midnight-navy surfaces.
 */
export function PicovaMark({ className, size = 36 }: PicovaMarkProps) {
  const uid = useId().replace(/:/g, "");
  const tealId = `pv-teal-${uid}`;
  const orangeId = `pv-orange-${uid}`;
  const violetId = `pv-violet-${uid}`;
  const blueId = `pv-blue-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id={tealId} x1="8" y1="6" x2="46" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16D9E8" />
          <stop offset="100%" stopColor="#00B09B" />
        </linearGradient>
        <linearGradient id={orangeId} x1="54" y1="6" x2="96" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFAE34" />
          <stop offset="55%" stopColor="#FF7538" />
          <stop offset="100%" stopColor="#FF3D68" />
        </linearGradient>
        <linearGradient id={violetId} x1="8" y1="52" x2="46" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#4A25C9" />
        </linearGradient>
        <linearGradient id={blueId} x1="54" y1="52" x2="96" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22B8FF" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>

      {/* Top-left: Teal/Cyan rounded square */}
      <rect x="8" y="6" width="38" height="38" rx="8" fill={`url(#${tealId})`} />

      {/* Top-right: Orange/Coral quarter arc */}
      <path
        d="M54 6 H60 C80 6 95 21 95 39 C95 41.8 92.8 44 90 44 H58 C55.8 44 54 42.2 54 40 V6 Z"
        fill={`url(#${orangeId})`}
      />

      {/* Bottom-left: Tall Violet/Purple stem */}
      <rect x="8" y="52" width="38" height="54" rx="8" fill={`url(#${violetId})`} />

      {/* Bottom-right: Electric Blue quarter arc */}
      <path
        d="M54 56 C54 53.8 55.8 52 58 52 H90 C92.8 52 95 54.2 95 57 C95 75 80 90 60 90 H54 V56 Z"
        fill={`url(#${blueId})`}
      />
    </svg>
  );
}

interface PicovaLogoProps {
  showTagline?: boolean;
  className?: string;
}

export function PicovaLogo({ showTagline = false, className }: PicovaLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <PicovaMark size={showTagline ? 42 : 34} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.12rem] font-bold tracking-[-0.02em] text-white">
          Picova <span className="font-medium text-ink-soft">Tech</span>
        </span>
        {showTagline ? (
          <span className="mt-1.5 font-mono text-[0.58rem] font-medium uppercase tracking-[0.26em] text-ink-muted">
            Build <span className="text-cyan">·</span> Innovate{" "}
            <span className="text-cyan">·</span> Grow
          </span>
        ) : null}
      </span>
    </span>
  );
}
