import { cn } from "@/lib/utils";

interface CountryFlagProps {
  code: string;
  size?: number;
  className?: string;
}

/**
 * Crisp cross-platform inline SVG flags (avoids Windows emoji rendering fallbacks like "BD").
 */
export function CountryFlag({ code, size = 22, className }: CountryFlagProps) {
  const w = size;
  const h = size;

  switch (code.toUpperCase()) {
    case "BD":
      return (
        <svg viewBox="0 0 36 36" width={w} height={h} aria-hidden="true" className={cn("shrink-0 rounded-full", className)}>
          <rect width="36" height="36" fill="#006A4E" />
          <circle cx="16.5" cy="18" r="8.2" fill="#F42A41" />
        </svg>
      );
    case "US":
      return (
        <svg viewBox="0 0 36 36" width={w} height={h} aria-hidden="true" className={cn("shrink-0 rounded-full", className)}>
          <rect width="36" height="36" fill="#FFFFFF" />
          {[0, 6, 12, 18, 24, 30].map((y) => (
            <rect key={y} y={y} width="36" height="3.2" fill="#B22234" />
          ))}
          <rect width="18" height="18" fill="#3C3B6E" />
          {[4, 9, 14].map((x) =>
            [4.5, 9, 13.5].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1" fill="#FFFFFF" />
            ))
          )}
        </svg>
      );
    case "UK":
    case "GB":
      return (
        <svg viewBox="0 0 36 36" width={w} height={h} aria-hidden="true" className={cn("shrink-0 rounded-full", className)}>
          <rect width="36" height="36" fill="#012169" />
          <path d="M0 0L36 36M36 0L0 36" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M0 0L36 36M36 0L0 36" stroke="#C8102E" strokeWidth="2.8" />
          <path d="M18 0V36M0 18H36" stroke="#FFFFFF" strokeWidth="9" />
          <path d="M18 0V36M0 18H36" stroke="#C8102E" strokeWidth="5.2" />
        </svg>
      );
    case "CA":
      return (
        <svg viewBox="0 0 36 36" width={w} height={h} aria-hidden="true" className={cn("shrink-0 rounded-full", className)}>
          <rect width="36" height="36" fill="#FFFFFF" />
          <rect width="9.5" height="36" fill="#D80621" />
          <rect x="26.5" width="9.5" height="36" fill="#D80621" />
          <path
            d="M18 8l1.6 4.4 2.8-1.4-1.2 4 3.4-.2-1.4 2.2 2.4 1.6-4.4 1.6.4 2.4-2.8-.6V27h-1.6v-5l-2.8.6.4-2.4-4.4-1.6 2.4-1.6-1.4-2.2 3.4.2-1.2-4 2.8 1.4Z"
            fill="#D80621"
          />
        </svg>
      );
    case "AU":
      return (
        <svg viewBox="0 0 36 36" width={w} height={h} aria-hidden="true" className={cn("shrink-0 rounded-full", className)}>
          <rect width="36" height="36" fill="#012169" />
          <rect width="18" height="16" fill="#012169" />
          <path d="M0 0L18 16M18 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0L18 16M18 0L0 16" stroke="#C8102E" strokeWidth="1.5" />
          <path d="M9 0V16M0 8H18" stroke="#FFFFFF" strokeWidth="4.6" />
          <path d="M9 0V16M0 8H18" stroke="#C8102E" strokeWidth="2.4" />
          <circle cx="9" cy="25" r="2.2" fill="#FFFFFF" />
          <circle cx="26" cy="11" r="1.4" fill="#FFFFFF" />
          <circle cx="29" cy="17" r="1.4" fill="#FFFFFF" />
          <circle cx="24" cy="20" r="1.4" fill="#FFFFFF" />
          <circle cx="27" cy="26" r="1.7" fill="#FFFFFF" />
        </svg>
      );
    case "AE":
      return (
        <svg viewBox="0 0 36 36" width={w} height={h} aria-hidden="true" className={cn("shrink-0 rounded-full", className)}>
          <rect width="36" height="12" fill="#00732F" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
          <rect y="24" width="36" height="12" fill="#000000" />
          <rect width="10.5" height="36" fill="#FF0000" />
        </svg>
      );
    default:
      return (
        <span className={cn("inline-flex items-center justify-center rounded-full bg-white/10 font-mono text-[0.55rem] text-white", className)} style={{ width: w, height: h }}>
          {code}
        </span>
      );
  }
}
