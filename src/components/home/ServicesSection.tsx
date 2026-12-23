"use client";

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
import { services, type ServiceItem } from "@/data/services";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { cn } from "@/lib/utils";

function ServiceIcon({ name, className }: { name: ServiceItem["iconName"]; className?: string }) {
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

/**
 * Distinct miniature editorial artwork for each service so none look like identical template cards.
 */
function ServiceVisual({ slug, accent }: { slug: string; accent: string }) {
  switch (slug) {
    case "web-development":
      return (
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#050B1C]/80 p-4">
          <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-cyan/50" />
            </div>
            <div className="h-2 w-28 rounded-full bg-white/[0.08]" />
          </div>
          <div className="mt-4 grid grid-cols-12 gap-3">
            <div className="col-span-7 space-y-2.5">
              <div className="h-3 w-3/4 rounded-full bg-gradient-to-r from-cyan/70 to-blue-500/40" />
              <div className="h-2 w-full rounded-full bg-white/10" />
              <div className="h-2 w-5/6 rounded-full bg-white/[0.07]" />
              <div className="pt-2 flex gap-2">
                <span className="h-6 w-20 rounded-full bg-cyan/25 border border-cyan/35" />
                <span className="h-6 w-16 rounded-full bg-white/[0.05] border border-white/10" />
              </div>
            </div>
            <div className="col-span-5 rounded-xl border border-cyan/20 bg-gradient-to-br from-cyan/15 via-blue-600/10 to-transparent p-3 flex flex-col justify-between">
              <div className="h-1.5 w-8 rounded-full bg-cyan/60" />
              <div className="h-8 rounded-lg bg-white/[0.06]" />
            </div>
          </div>
        </div>
      );
    case "mobile-app-development":
      return (
        <div className="mt-8 flex justify-center">
          <div className="w-32 aspect-[9/16] rounded-[1.85rem] border border-white/15 bg-[#050B1C] p-2 shadow-2xl flex flex-col">
            <div className="mx-auto mb-2 h-1.5 w-9 rounded-full bg-white/15" />
            <div className="flex flex-1 flex-col gap-2 rounded-[1.25rem] bg-[#0D1B35]/90 p-2">
              <div className="h-16 rounded-xl bg-gradient-to-tr from-[#2563EB]/45 to-[#8B5CF6]/45" />
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-9 rounded-lg bg-white/[0.06]" />
                <div className="h-9 rounded-lg bg-white/[0.06]" />
              </div>
              <div className="space-y-1.5 pt-1">
                <div className="h-1.5 w-4/5 rounded-full bg-white/18" />
                <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
              </div>
              <div className="mt-auto h-6 rounded-full border border-cyan/30 bg-cyan/15" />
            </div>
          </div>
        </div>
      );
    case "custom-software-development":
      return (
        <div className="mt-8 grid grid-cols-3 gap-2.5">
          {[42, 68, 54].map((h, i) => (
            <div
              key={i}
              className="flex h-24 flex-col justify-end rounded-xl border border-white/[0.07] bg-[#050B1C]/80 p-2.5"
            >
              <div
                className="w-full rounded-md"
                style={{
                  height: `${h}%`,
                  background: `linear-gradient(180deg, ${accent}99, ${accent}22)`,
                }}
              />
            </div>
          ))}
        </div>
      );
    case "ui-ux-design":
      return (
        <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#050B1C]/75 p-4">
          <div className="flex -space-x-2">
            {["#16D9E8", "#2563EB", "#8B5CF6", "#FF8738"].map((c) => (
              <span
                key={c}
                className="h-9 w-9 rounded-full border-2 border-[#050B1C]"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <div className="flex flex-1 items-center gap-2">
            <span className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[0.65rem] text-ink-soft">
              Aa Display
            </span>
            <span className="rounded-lg border border-purple/30 bg-purple/10 px-2.5 py-1 font-mono text-[0.65rem] text-[#E3C8FF]">
              Grid / 12
            </span>
            <span className="hidden rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[0.65rem] text-ink-muted sm:inline-block">
              Tokens
            </span>
          </div>
        </div>
      );
    case "ai-automation":
      return (
        <div className="mt-8 flex items-center gap-2 text-[0.68rem] font-mono">
          <span className="rounded-lg border border-orange/35 bg-orange/12 px-3 py-2 text-[#FFD0A8]">
            Trigger
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-orange/60 to-violet/60" />
          <span className="rounded-lg border border-white/15 bg-white/[0.05] px-3 py-2 text-ink-soft">
            AI Flow
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-violet/60 to-cyan/60" />
          <span className="rounded-lg border border-cyan/35 bg-cyan/12 px-3 py-2 text-cyan">
            Output
          </span>
        </div>
      );
    default:
      return (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#050B1C]/75 px-4 py-4">
          <div className="flex flex-wrap items-center gap-2">
            {["Social", "Content", "Brand"].map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-teal/25 bg-teal/10 px-2.5 py-1 font-mono text-[0.64rem] text-teal"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-end gap-1.5" aria-hidden="true">
            {[16, 22, 19, 28, 34].map((h, i) => (
              <span
                key={i}
                className="w-2 rounded-full bg-gradient-to-t from-teal/35 to-teal"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
          <svg viewBox="0 0 120 38" className="h-9 w-28" aria-hidden="true">
            <path
              d="M2 32 C22 28, 30 14, 52 18 C72 22, 82 6, 118 4"
              fill="none"
              stroke="#00C9A7"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
  }
}

export function ServicesSection() {
  const layoutClasses = [
    "lg:col-span-7",
    "lg:col-span-5",
    "lg:col-span-5",
    "lg:col-span-7",
    "lg:col-span-6",
    "lg:col-span-6",
  ];

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#08142B] py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-16 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-[#2563EB]/8 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              04 · Capabilities
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Everything You Need to{" "}
              <span className="text-brand-gradient">Build, Innovate & Grow.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-ink-soft transition-all hover:border-cyan/40 hover:text-white"
            >
              <span>View all services</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {services.map((service, idx) => (
            <Reveal
              key={service.slug}
              delay={0.05 * idx}
              className={cn(layoutClasses[idx])}
            >
              <TiltCard maxTilt={3.2} className="h-full">
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-gradient-to-br from-[#0D1B35]/90 to-[#060E21]/95 p-7 transition-all duration-300 hover:border-white/25 sm:p-8"
                >
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-25"
                    style={{ backgroundColor: service.accent }}
                  />

                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]"
                        style={{ color: service.accent }}
                      >
                        <ServiceIcon name={service.iconName} className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-ink-dim">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-cyan">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-[0.96rem]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="relative">
                    <ServiceVisual slug={service.slug} accent={service.accent} />

                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-5 text-sm font-medium text-ink-soft">
                      <span className="transition-colors group-hover:text-white">
                        Explore {service.shortTitle}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink-dim transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" />
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
