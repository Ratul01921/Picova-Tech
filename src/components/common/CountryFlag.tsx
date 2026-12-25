import { cn } from "@/lib/utils";

interface CountryFlagProps {
  code: string;
  size?: number;
  className?: string;
}

/**
 * Crisp cross-platform inline SVG flags for all 12 globe markets.
 */
export function CountryFlag({ code, size = 22, className }: CountryFlagProps) {
  const c = code.toUpperCase();
  const base = cn("shrink-0 rounded-full", className);

  switch (c) {
    case "BD":
      return (
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
          <rect width="36" height="36" fill="#006A4E" />
          <circle cx="16.5" cy="18" r="8.2" fill="#F42A41" />
        </svg>
      );
    case "US":
      return (
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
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
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
          <rect width="36" height="36" fill="#012169" />
          <path d="M0 0L36 36M36 0L0 36" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M0 0L36 36M36 0L0 36" stroke="#C8102E" strokeWidth="2.8" />
          <path d="M18 0V36M0 18H36" stroke="#FFFFFF" strokeWidth="9" />
          <path d="M18 0V36M0 18H36" stroke="#C8102E" strokeWidth="5.2" />
        </svg>
      );
    case "CA":
      return (
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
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
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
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
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
          <rect width="36" height="12" fill="#00732F" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
          <rect y="24" width="36" height="12" fill="#000000" />
          <rect width="10.5" height="36" fill="#FF0000" />
        </svg>
      );
    case "DE":
      return (
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
          <rect width="36" height="12" fill="#111111" />
          <rect y="12" width="36" height="12" fill="#DD0000" />
          <rect y="24" width="36" height="12" fill="#FFCE00" />
        </svg>
      );
    case "NL":
      return (
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
          <rect width="36" height="12" fill="#AE1C28" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
          <rect y="24" width="36" height="12" fill="#21468B" />
        </svg>
      );
    case "SG":
      return (
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
          <rect width="36" height="18" fill="#EF3340" />
          <rect y="18" width="36" height="18" fill="#FFFFFF" />
          <circle cx="11.5" cy="9.5" r="5" fill="#FFFFFF" />
          <circle cx="13.2" cy="9.5" r="4.2" fill="#EF3340" />
          <circle cx="14.5" cy="7.2" r="0.9" fill="#FFFFFF" />
          <circle cx="16.4" cy="8.8" r="0.9" fill="#FFFFFF" />
          <circle cx="15.8" cy="11.2" r="0.9" fill="#FFFFFF" />
          <circle cx="13.6" cy="11.5" r="0.9" fill="#FFFFFF" />
          <circle cx="12.9" cy="9.2" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    case "SA":
      return (
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
          <rect width="36" height="36" fill="#006C35" />
          <rect x="8" y="13" width="20" height="3.2" rx="1.6" fill="#FFFFFF" opacity="0.9" />
          <rect x="10" y="19.5" width="16" height="2" rx="1" fill="#FFFFFF" opacity="0.9" />
          <rect x="22" y="18.2" width="1.8" height="4.6" rx="0.9" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );
    case "FR":
      return (
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
          <rect width="12" height="36" fill="#002395" />
          <rect x="12" width="12" height="36" fill="#FFFFFF" />
          <rect x="24" width="12" height="36" fill="#ED2939" />
        </svg>
      );
    case "SE":
      return (
        <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true" className={base}>
          <rect width="36" height="36" fill="#006AA7" />
          <rect x="10.5" width="5.5" height="36" fill="#FECC00" />
          <rect y="15.2" width="36" height="5.5" fill="#FECC00" />
        </svg>
      );
    default:
      return (
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-full bg-white/10 font-mono text-[0.55rem] text-white",
            className
          )}
          style={{ width: size, height: size }}
        >
          {code}
        </span>
      );
  }
}
