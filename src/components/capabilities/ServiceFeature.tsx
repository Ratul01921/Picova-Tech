"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Layers,
  Palette,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { TiltCard } from "@/components/motion/TiltCard";
import { cn } from "@/lib/utils";

function ServiceIcon({
  name,
  className,
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "code":
      return <Code2 className={className} />;
    case "smartphone":
      return <Smartphone className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "palette":
      return <Palette className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    default:
      return <TrendingUp className={className} />;
  }
}

function FeatureArtwork({
  slug,
  accent,
  isFeatured,
}: {
  slug: string;
  accent: string;
  isFeatured: boolean;
}) {
  switch (slug) {
    case "web-development":
      return (
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl border border-white/10 bg-[#050B1C]/88 p-5",
            isFeatured ? "mt-7" : "mt-6"
          )}
        >
          <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-cyan" />
            </div>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-0.5 font-mono text-[0.6rem] text-ink-dim">
              responsive · fast · seo-ready
            </span>
          </div>

          <div className="mt-5 grid grid-cols-12 gap-4">
            <div className="col-span-7 flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="h-3.5 w-4/5 rounded-full bg-gradient-to-r from-cyan via-blue-400 to-violet/60" />
                <div className="h-2.5 w-full rounded-full bg-white/12" />
                <div className="h-2.5 w-3/4 rounded-full bg-white/[0.07]" />
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="rounded-full border border-cyan/35 bg-cyan/15 px-3 py-1 font-mono text-[0.6rem] text-cyan">
                  E-Commerce
                </span>
                <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[0.6rem] text-ink-soft">
                  Next.js
                </span>
                <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[0.6rem] text-ink-muted">
                  Custom Web
                </span>
              </div>
            </div>

            <div className="col-span-5 grid grid-rows-2 gap-2.5">
              <div className="rounded-xl border border-cyan/25 bg-gradient-to-br from-cyan/20 via-blue-600/10 to-transparent p-3">
                <div className="h-1.5 w-8 rounded-full bg-cyan/80" />
                <div className="mt-2 h-8 rounded-lg bg-white/[0.07]" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.03]" />
                <div className="rounded-xl border border-white/[0.08] bg-gradient-to-t from-violet/25 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      );

    case "mobile-app-development":
      return (
        <div className="mt-7 flex flex-1 items-center justify-center gap-5 rounded-2xl border border-white/[0.07] bg-[#050B1C]/65 px-5 py-6">
          <div className="relative w-36 aspect-[9/16] -rotate-2 rounded-[1.9rem] border border-white/18 bg-[#050B1C] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:rotate-0 group-hover:-translate-y-1">
            <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-white/18" />
            <div className="flex h-[calc(100%-0.9rem)] flex-col gap-2.5 rounded-[1.25rem] bg-[#0D1B35]/95 p-2.5">
              <div className="h-16 rounded-xl bg-gradient-to-tr from-[#2563EB]/55 to-[#8B5CF6]/55" />
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-10 rounded-lg bg-white/[0.07]" />
                <div className="h-10 rounded-lg bg-cyan/18" />
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-4/5 rounded-full bg-white/18" />
                <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
              </div>
              <div className="mt-auto h-7 rounded-full border border-blue-400/35 bg-blue-500/22" />
            </div>
          </div>
          <div className="hidden space-y-2.5 sm:block">
            {["Android & iOS", "Touch-first UX", "Smooth Flows", "API Ready"].map((pill) => (
              <div
                key={pill}
                className="rounded-full border border-white/10 bg-[#08142B]/90 px-3.5 py-1.5 font-mono text-[0.65rem] text-ink-soft"
              >
                {pill}
              </div>
            ))}
          </div>
        </div>
      );

    case "custom-software-development":
      return (
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-[#050B1C]/80 p-4">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Orders", h: "55%" },
              { label: "Ops", h: "82%" },
              { label: "Data", h: "68%" },
            ].map((bar) => (
              <div
                key={bar.label}
                className="flex h-24 flex-col justify-end rounded-xl border border-white/[0.06] bg-[#08142B] p-2.5"
              >
                <div
                  className="w-full rounded-md transition-all duration-500 group-hover:brightness-125"
                  style={{
                    height: bar.h,
                    background: `linear-gradient(180deg, ${accent}, ${accent}24)`,
                  }}
                />
                <span className="mt-2 font-mono text-[0.58rem] text-ink-dim">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "ui-ux-design":
      return (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#050B1C]/80 p-5">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2.5">
              {["#16D9E8", "#2563EB", "#8B5CF6", "#FF8738"].map((c) => (
                <span
                  key={c}
                  className="h-10 w-10 rounded-full border-2 border-[#050B1C] transition-transform duration-300 group-hover:translate-x-0.5"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <div className="space-y-1">
              <p className="font-display text-sm font-semibold text-white">
                System Tokens
              </p>
              <p className="font-mono text-[0.62rem] text-ink-dim">
                Color · Type · Motion
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-[0.64rem]">
            <span className="rounded-lg border border-purple/35 bg-purple/12 px-3 py-1.5 text-[#E5CEFF]">
              Space Grotesk
            </span>
            <span className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-ink-soft">
              12-Col Grid
            </span>
          </div>
        </div>
      );

    case "ai-automation":
      return (
        <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-[#050B1C]/80 p-4 font-mono text-[0.66rem]">
          <span className="rounded-xl border border-orange/40 bg-orange/15 px-3 py-2 text-[#FFD0A8]">
            Input
          </span>
          <span className="h-[2px] flex-1 bg-gradient-to-r from-orange via-violet to-cyan" />
          <span className="rounded-xl border border-violet/40 bg-violet/15 px-3 py-2 text-[#DFD1FF]">
            AI Step
          </span>
          <span className="h-[2px] flex-1 bg-gradient-to-r from-violet to-cyan" />
          <span className="rounded-xl border border-cyan/40 bg-cyan/15 px-3 py-2 text-cyan">
            Action
          </span>
        </div>
      );

    default:
      return (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#050B1C]/80 px-5 py-4">
          <div className="flex flex-wrap gap-2">
            {["Social", "Content", "Brand"].map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-teal/30 bg-teal/12 px-2.5 py-1 font-mono text-[0.64rem] text-teal"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-end gap-1.5" aria-hidden="true">
            {[14, 20, 17, 26, 32].map((h, i) => (
              <span
                key={i}
                className="w-2 rounded-full bg-gradient-to-t from-teal/35 to-teal"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
          <svg viewBox="0 0 120 38" className="h-9 w-28" aria-hidden="true">
            <path
              d="M2 32 C22 28, 32 14, 52 18 C72 22, 86 6, 116 4"
              fill="none"
              stroke="#00C9A7"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle cx="116" cy="4" r="3.5" fill="#16D9E8" />
          </svg>
        </div>
      );
  }
}

interface ServiceFeatureProps {
  service: ServiceItem;
  isFeatured?: boolean;
  className?: string;
}

export function ServiceFeature({
  service,
  isFeatured = false,
  className,
}: ServiceFeatureProps) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <TiltCard maxTilt={isFeatured ? 2.4 : 3.2} className={cn("h-full", className)}>
      <Link
        href={`/services/${service.slug}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
        className={cn(
          "group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white/[0.1] bg-gradient-to-br from-[#0D1B35]/92 to-[#060E21]/96 transition-colors duration-300 hover:border-white/25",
          isFeatured ? "p-7 sm:p-10" : "p-6 sm:p-8"
        )}
      >
        {/* Cursor-following subtle radial light */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, ${service.accent}1A, transparent 70%)`,
          }}
        />

        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div
                className={cn(
                  "inline-flex items-center justify-center rounded-2xl border border-white/12 bg-[#050B1C]/80 transition-transform duration-300 group-hover:scale-105",
                  isFeatured ? "h-13 w-13" : "h-11 w-11"
                )}
                style={{ color: service.accent }}
              >
                <ServiceIcon name={service.iconName} className={isFeatured ? "h-6 w-6" : "h-5 w-5"} />
              </div>
              {isFeatured ? (
                <span className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-cyan">
                  Core Flagship
                </span>
              ) : null}
            </div>
            <span className="font-mono text-xs text-ink-dim">{service.index}</span>
          </div>

          <h3
            className={cn(
              "mt-6 font-display font-bold tracking-tight text-white transition-colors group-hover:text-cyan",
              isFeatured ? "text-3xl sm:text-4xl" : "text-2xl"
            )}
          >
            {service.title}
          </h3>
          <p
            className={cn(
              "mt-3 max-w-xl leading-relaxed text-ink-muted",
              isFeatured ? "text-base" : "text-sm sm:text-[0.95rem]"
            )}
          >
            {isFeatured ? service.longDescription : service.summary}
          </p>
        </div>

        <div className="relative">
          <FeatureArtwork
            slug={service.slug}
            accent={service.accent}
            isFeatured={isFeatured}
          />

          <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-5 text-sm font-medium text-ink-soft">
            <span className="transition-colors group-hover:text-white">
              Explore {service.shortTitle}
            </span>
            <ArrowUpRight className="h-4 w-4 text-ink-dim transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" />
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
