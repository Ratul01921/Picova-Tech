"use client";

import type { TechLogoItem } from "@/data/technologies";

function TechSvg({ id }: { id: string }) {
  const cls = "h-10 w-10 sm:h-12 sm:w-12";
  switch (id) {
    case "shopify":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M23.8 7.8c-.03-.2-.2-.3-.35-.32-.15-.02-3.05-.22-3.05-.22s-2.02-1.97-2.25-2.2c-.22-.22-.65-.15-.82-.1l-1.1.34c-.66-1.9-1.82-3.65-3.85-3.65h-.18C11.6 1 10.9.65 10.28.65 7.4.65 6.02 4.25 5.58 6.1L3.1 6.86c-.77.24-.8.26-.9 1L.25 22.8 18.6 26.2 28 24.1 23.8 7.8Zm-7.65-2.03-1.45.45c0-1.08-.15-2.6-.66-3.9 1.04.2 1.65 1.72 2.11 3.45Zm-2.75.85-3.92 1.2c.38-1.46 1.1-2.92 2.48-3.43.52 1.12.66 2.15 1.44 2.23ZM11.8 2.4c.22 0 .44.08.62.22-.98.46-2.04 1.62-2.48 3.94l-3.08.95C7.42 5.42 8.78 2.4 11.8 2.4Z" />
          <path d="M16.5 14.2c-.78-.42-1.26-.78-1.26-1.3 0-.66.58-1.08 1.5-1.08 1.06 0 1.92.44 1.92.44l.72-2.2s-.66-.52-2.58-.52c-2.66 0-4.5 1.42-4.5 3.45 0 1.16.82 2.04 1.92 2.66.88.5 1.2.86 1.2 1.38 0 .54-.44.98-1.26.98-1.22 0-2.32-.64-2.32-.64l-.74 2.22s1.02.68 2.94.68c2.72 0 4.66-1.34 4.66-3.52 0-1.24-.94-2.12-2.2-2.55Z" fill="#050B1C" />
        </svg>
      );
    case "wordpress":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M16 3C8.83 3 3 8.83 3 16s5.83 13 13 13 13-5.83 13-13S23.17 3 16 3Zm-10.9 13c0-1.56.34-3.03.93-4.36l5.12 14.03A10.88 10.88 0 0 1 5.1 16Zm10.9 10.9c-1.07 0-2.1-.16-3.08-.45l3.27-9.5 3.35 9.18a10.8 10.8 0 0 1-3.54.77Zm1.5-15.96c.66-.04 1.25-.1 1.25-.1.59-.07.52-.93-.07-.9 0 0-1.77.14-2.92.14-1.08 0-2.89-.14-2.89-.14-.59-.03-.66.86-.07.9 0 0 .56.06 1.15.1l1.71 4.68-2.4 7.2L9.45 10.94c.66-.04 1.25-.1 1.25-.1.59-.07.52-.93-.07-.9 0 0-1.77.14-2.92.14-.2 0-.45-.01-.7-.02A10.86 10.86 0 0 1 16 5.1c2.84 0 5.42 1.09 7.36 2.86-.05 0-.09-.01-.14-.01-1.08 0-1.84.94-1.84 1.94 0 .9.52 1.66 1.08 2.57.42.73.9 1.66.9 3.01 0 .94-.36 2.02-.83 3.53l-1.09 3.63-3.94-11.69Zm4.82 13.78 3.31-9.57c.62-1.54.82-2.78.82-3.88 0-.4-.03-.77-.07-1.11A10.85 10.85 0 0 1 26.9 16c0 4-2.17 7.49-5.38 9.37l.8-.65Z" />
        </svg>
      );
    case "woocommerce":
      return (
        <svg viewBox="0 0 40 32" className="h-9 w-12 fill-current sm:h-11 sm:w-14" aria-hidden="true">
          <rect x="2" y="5" width="36" height="20" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M12 25l-2 4 6-4" fill="currentColor" />
          <text x="20" y="18.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fontFamily="system-ui, sans-serif">
            WOO
          </text>
        </svg>
      );
    case "elementor":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="9.5" y="9.5" width="3.2" height="13" rx="0.6" />
          <rect x="15" y="9.5" width="7.5" height="3" rx="0.6" />
          <rect x="15" y="14.5" width="7.5" height="3" rx="0.6" />
          <rect x="15" y="19.5" width="7.5" height="3" rx="0.6" />
        </svg>
      );
    case "html5":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M5.5 3h21l-1.9 21.4L16 27.5l-8.6-3.1L5.5 3Zm16.9 6.6.2-2.7H9.4l.8 8.3h9.2l-.3 3.5-3.1.9-3.1-.9-.2-2.2h-2.7l.4 4.3 5.6 1.7 5.6-1.7.7-8.4h-9.6l-.3-2.8h9.9Z" />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M5.5 3h21l-1.9 21.4L16 27.5l-8.6-3.1L5.5 3Zm16.7 6.5.2-2.6H9.6l.3 2.6h9.6l-.3 2.8h-9l.2 2.6h8.5l-.3 3.5-2.6.8-2.6-.8-.2-1.8H10.5l.3 3.9 5.2 1.6 5.2-1.6 1-11Z" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="currentColor" opacity="0.22" />
          <text x="16" y="22.5" textAnchor="middle" fill="currentColor" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
            JS
          </text>
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="currentColor" opacity="0.22" />
          <text x="16" y="22.5" textAnchor="middle" fill="currentColor" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
            TS
          </text>
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-none stroke-current`} strokeWidth="1.9" aria-hidden="true">
          <circle cx="16" cy="16" r="2.7" className="fill-current stroke-none" />
          <ellipse cx="16" cy="16" rx="12.5" ry="5" />
          <ellipse cx="16" cy="16" rx="12.5" ry="5" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12.5" ry="5" transform="rotate(120 16 16)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M11.5 22V10l12 15.2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 10v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M16 7c-3.8 0-6.2 1.9-7.1 5.7 1.4-1.9 3.1-2.6 5-2.1 1.1.3 1.9 1.1 2.7 2 1.4 1.4 3 3 6.5 3 3.8 0 6.2-1.9 7.1-5.7-1.4 1.9-3.1 2.6-5 2.1-1.1-.3-1.9-1.1-2.7-2C21.1 8.6 19.5 7 16 7ZM8.9 16.4c-3.8 0-6.2 1.9-7.1 5.7 1.4-1.9 3.1-2.6 5-2.1 1.1.3 1.9 1.1 2.7 2 1.4 1.4 3 3 6.5 3 3.8 0 6.2-1.9 7.1-5.7-1.4 1.9-3.1 2.6-5 2.1-1.1-.3-1.9-1.1-2.7-2-1.4-1.4-3-3-6.5-3Z" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-none stroke-current`} strokeWidth="2.1" aria-hidden="true">
          <path d="M16 3 27 9.3v13.4L16 29 5 22.7V9.3L16 3Z" />
          <path d="M16 11v10m-4.5-6.5L16 11l4.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 42 32" className="h-9 w-12 sm:h-11 sm:w-14" aria-hidden="true">
          <text x="21" y="21.5" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="700" fontFamily="monospace">
            ex
          </text>
          <rect x="6" y="7" width="30" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M16 3c-.3 1.2-6 6.8-6 14 0 5.4 4.2 8.7 5.2 9.4l.8 2.6.8-2.6c1-.7 5.2-4 5.2-9.4 0-7.2-5.7-12.8-6-14Zm0 20.6v-9.2c0-.4-.3-.6-.6-.6.6.1 1.2.1 1.2 0-.3 0-.6.2-.6.6v9.2Z" />
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 40 32" className="h-9 w-12 sm:h-11 sm:w-14" aria-hidden="true">
          <ellipse cx="20" cy="16" rx="18" ry="10.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="20" y="20" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="800" fontStyle="italic" fontFamily="system-ui, sans-serif">
            PHP
          </text>
        </svg>
      );
    case "laravel":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-none stroke-current`} strokeWidth="1.9" aria-hidden="true">
          <path d="M6 10l5-3 5 3v6l-5 3-5-3v-6Z" strokeLinejoin="round" />
          <path d="M16 16l5-3 5 3v6l-5 3-5-3v-6Z" strokeLinejoin="round" />
          <path d="M11 19v6l5 3 5-3v-3" strokeLinejoin="round" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M15.8 4c-5.4 0-5 2.4-5 2.4v2.5h5.2v.8H8.6S5 9.3 5 14.8s3.1 5.3 3.1 5.3h1.8v-2.6s-.1-3.1 3-3.1h5.2s2.9.05 2.9-2.8V6.9S21.4 4 15.8 4Zm-2.8 1.9a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" opacity="0.95" />
          <path d="M16.2 28c5.4 0 5-2.4 5-2.4v-2.5H16v-.8h7.4s3.6.4 3.6-5.1-3.1-5.3-3.1-5.3h-1.8v2.6s.1 3.1-3 3.1h-5.2s-2.9-.05-2.9 2.8v4.7S10.6 28 16.2 28Zm2.8-1.9a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" opacity="0.7" />
        </svg>
      );
    case "django":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="16" y="21.5" textAnchor="middle" fill="currentColor" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
            dj
          </text>
        </svg>
      );
    case "postgresql":
    case "mysql":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-none stroke-current`} strokeWidth="2" aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="10" ry="3.8" />
          <path d="M6 8.5v7c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-7" />
          <path d="M6 15.5v7c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-7" />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M7.5 23.5 11.2 4.8c.2-.8 1.2-1 1.7-.3l4.1 6.7-9.5 12.3Z" opacity="0.75" />
          <path d="M7.5 23.5 21 9.6c.6-.6 1.6-.3 1.8.5L25 23.5l-8.8 5.1c-.4.2-.8.2-1.2 0l-7.5-5.1Z" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 36 32" className="h-10 w-12 fill-current sm:h-12 sm:w-14" aria-hidden="true">
          <rect x="6" y="12" width="4" height="3.5" rx="0.5" />
          <rect x="11" y="12" width="4" height="3.5" rx="0.5" />
          <rect x="16" y="12" width="4" height="3.5" rx="0.5" />
          <rect x="11" y="7.8" width="4" height="3.5" rx="0.5" />
          <rect x="16" y="7.8" width="4" height="3.5" rx="0.5" />
          <path d="M3 17.5h23c1.6 0 2.6-.7 3.2-1.8 1.2.4 2.5.4 3.4-.2-.4 2-1.9 3.1-3.3 3.4C27.2 23.2 22.8 26 15.8 26 8.2 26 3.8 22.4 3 17.5Z" />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M16 5 29 26.5H3L16 5Z" />
        </svg>
      );
    case "cloudinary":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-none stroke-current`} strokeWidth="2" aria-hidden="true">
          <path d="M8.5 23h15a5.5 5.5 0 0 0 1.2-10.87A7 7 0 0 0 11 10.6 4.8 4.8 0 0 0 8.5 23Z" strokeLinejoin="round" />
          <path d="M13 18.5l3-3 3 3m-3-3v5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "threejs":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-none stroke-current`} strokeWidth="2" aria-hidden="true">
          <path d="M16 4 28 26H4L16 4Z" strokeLinejoin="round" />
          <path d="M16 11.5 22.5 23h-13L16 11.5Z" strokeLinejoin="round" />
          <path d="M10 15l6 11 6-11" strokeLinejoin="round" />
        </svg>
      );
    case "framer":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M7 4h18v8h-9L7 4Zm0 8h9l9 8H7v-8Zm0 8h9v8l-9-8Z" />
        </svg>
      );
    case "gsap":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
          <text x="16" y="19.5" textAnchor="middle" fill="currentColor" fontSize="8.8" fontWeight="800" fontFamily="system-ui, sans-serif">
            GSAP
          </text>
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-none stroke-current`} strokeWidth="2" aria-hidden="true">
          <rect x="9" y="3.5" width="7" height="8" rx="3.5" />
          <rect x="16" y="3.5" width="7" height="8" rx="3.5" />
          <rect x="9" y="11.5" width="7" height="8" rx="3.5" />
          <circle cx="19.5" cy="15.5" r="3.5" />
          <path d="M12.5 19.5h3.5V23a3.5 3.5 0 1 1-3.5-3.5Z" />
        </svg>
      );
    case "n8n":
      return (
        <svg viewBox="0 0 36 32" className="h-10 w-12 fill-none stroke-current sm:h-12 sm:w-14" strokeWidth="2.1" aria-hidden="true">
          <circle cx="6.5" cy="16" r="3" />
          <circle cx="16" cy="16" r="3" />
          <circle cx="29" cy="10" r="3" />
          <circle cx="29" cy="22" r="3" />
          <path d="M9.5 16H13M19 16c4 0 3.5-6 7-6M19 16c4 0 3.5 6 7 6" strokeLinecap="round" />
        </svg>
      );
    case "meta":
      return (
        <svg viewBox="0 0 36 32" className="h-10 w-12 fill-none stroke-current sm:h-12 sm:w-14" strokeWidth="2.4" aria-hidden="true">
          <path d="M4.5 21c0-6.5 3.5-11 6.8-11 3.6 0 5.4 4.2 6.7 6.8 1.3-2.6 3.1-6.8 6.7-6.8 3.3 0 6.8 4.5 6.8 11 0 2.8-1.4 4.2-3.2 4.2-3.1 0-5.4-4-7.8-8.2-2.4-4.2-4.7-8.2-7.8-8.2C8.4 8.8 4.5 14 4.5 21Z" />
        </svg>
      );
    case "googleads":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path d="M6.5 25 14.2 7.5a2.6 2.6 0 0 1 4.7 0L26 23.5" fill="none" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="7.5" cy="24.5" r="2.8" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M16 3C8.8 3 3 8.8 3 16c0 5.7 3.7 10.6 8.9 12.3.6.1.9-.3.9-.6v-2.2c-3.6.8-4.4-1.5-4.4-1.5-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3.1 1.4 3.8 1.1.1-.8.5-1.4.8-1.7-2.9-.3-5.9-1.4-5.9-6.4 0-1.4.5-2.6 1.3-3.5-.1-.3-.6-1.6.1-3.4 0 0 1.1-.3 3.6 1.3a12.3 12.3 0 0 1 6.5 0c2.5-1.6 3.6-1.3 3.6-1.3.7 1.8.2 3.1.1 3.4.8.9 1.3 2.1 1.3 3.5 0 5-3 6.1-5.9 6.4.5.4.9 1.2.9 2.4v3.5c0 .3.2.7.9.6A13 13 0 0 0 29 16C29 8.8 23.2 3 16 3Z" />
        </svg>
      );
  }
}

export function TechnologyLogo({
  item,
  decorative = false,
}: {
  item: TechLogoItem;
  decorative?: boolean;
}) {
  return (
    <div
      tabIndex={decorative ? -1 : 0}
      className="group relative mx-9 flex shrink-0 items-center justify-center py-5 outline-none sm:mx-13 lg:mx-16"
      title={item.name}
      aria-label={decorative ? undefined : item.name}
    >
      <div
        className="text-ink-muted/80 transition-all duration-300 group-hover:scale-115 group-hover:text-[var(--tech-color)] group-focus-visible:scale-115 group-focus-visible:text-[var(--tech-color)]"
        style={{ "--tech-color": item.brandColor } as React.CSSProperties}
      >
        <TechSvg id={item.id} />
      </div>

      {/* Tooltip visible only on hover or keyboard focus */}
      <span className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/14 bg-[#08142B]/95 px-2.5 py-0.5 font-mono text-[0.62rem] text-white opacity-0 transition-all duration-200 group-hover:-top-3 group-hover:opacity-100 group-focus-visible:-top-3 group-focus-visible:opacity-100">
        {item.name}
      </span>
    </div>
  );
}
