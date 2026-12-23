"use client";

import type { TechLogoItem } from "@/data/technologies";

function TechSvg({ id }: { id: string }) {
  switch (id) {
    case "html5":
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9 fill-current" aria-hidden="true">
          <path d="M5.5 3h21l-1.9 21.4L16 27.5l-8.6-3.1L5.5 3Zm16.9 6.6.2-2.7H9.4l.8 8.3h9.2l-.3 3.5-3.1.9-3.1-.9-.2-2.2h-2.7l.4 4.3 5.6 1.7 5.6-1.7.7-8.4h-9.6l-.3-2.8h9.9Z" />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9 fill-current" aria-hidden="true">
          <path d="M5.5 3h21l-1.9 21.4L16 27.5l-8.6-3.1L5.5 3Zm16.7 6.5.2-2.6H9.6l.3 2.6h9.6l-.3 2.8h-9l.2 2.6h8.5l-.3 3.5-2.6.8-2.6-.8-.2-1.8H10.5l.3 3.9 5.2 1.6 5.2-1.6 1-11Z" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="currentColor" opacity="0.22" />
          <text x="16" y="22.5" textAnchor="middle" fill="currentColor" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
            JS
          </text>
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="currentColor" opacity="0.22" />
          <text x="16" y="22.5" textAnchor="middle" fill="currentColor" fontSize="13.5" fontWeight="800" fontFamily="system-ui, sans-serif">
            TS
          </text>
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" className="fill-current stroke-none" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="1.9" />
          <path d="M11.5 22V10l12 15.2" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 10v8" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9 fill-current" aria-hidden="true">
          <path d="M16 7c-3.8 0-6.2 1.9-7.1 5.7 1.4-1.9 3.1-2.6 5-2.1 1.1.3 1.9 1.1 2.7 2 1.4 1.4 3 3 6.5 3 3.8 0 6.2-1.9 7.1-5.7-1.4 1.9-3.1 2.6-5 2.1-1.1-.3-1.9-1.1-2.7-2C21.1 8.6 19.5 7 16 7ZM8.9 16.4c-3.8 0-6.2 1.9-7.1 5.7 1.4-1.9 3.1-2.6 5-2.1 1.1.3 1.9 1.1 2.7 2 1.4 1.4 3 3 6.5 3 3.8 0 6.2-1.9 7.1-5.7-1.4 1.9-3.1 2.6-5 2.1-1.1-.3-1.9-1.1-2.7-2-1.4-1.4-3-3-6.5-3Z" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
          <path d="M16 3 27 9.3v13.4L16 29 5 22.7V9.3L16 3Z" />
          <path d="M16 11v10m-4.5-6.5L16 11l4.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "threejs":
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9 fill-none stroke-current" strokeWidth="1.9" aria-hidden="true">
          <path d="M16 4 28 26H4L16 4Z" strokeLinejoin="round" />
          <path d="M16 11.5 22.5 23h-13L16 11.5Z" strokeLinejoin="round" />
          <path d="M10 15l6 11 6-11" strokeLinejoin="round" />
        </svg>
      );
    case "framer":
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9 fill-current" aria-hidden="true">
          <path d="M7 4h18v8h-9L7 4Zm0 8h9l9 8H7v-8Zm0 8h9v8l-9-8Z" />
        </svg>
      );
    case "gsap":
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="16" y="19.5" textAnchor="middle" fill="currentColor" fontSize="8.8" fontWeight="800" fontFamily="system-ui, sans-serif">
            GSAP
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="h-9 w-9 fill-none stroke-current" strokeWidth="2.2" aria-hidden="true">
          <path d="M6 10l10-5 10 5-10 5-10-5Z" strokeLinejoin="round" />
          <path d="M6 16l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 22l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function TechnologyLogo({ item }: { item: TechLogoItem }) {
  return (
    <div
      className="group relative mx-8 flex shrink-0 items-center justify-center py-4 sm:mx-12 lg:mx-16"
      title={item.name}
      aria-label={item.name}
    >
      <div
        className="text-ink-muted/75 transition-all duration-300 group-hover:scale-115 group-hover:text-[var(--tech-color)]"
        style={{ "--tech-color": item.brandColor } as React.CSSProperties}
      >
        <TechSvg id={item.id} />
      </div>

      {/* Minimal hover tooltip — invisible by default to keep marquee strictly logo-only */}
      <span className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/12 bg-[#08142B]/95 px-2.5 py-0.5 font-mono text-[0.6rem] text-white opacity-0 transition-all duration-200 group-hover:-top-4 group-hover:opacity-100">
        {item.name}
      </span>
    </div>
  );
}
