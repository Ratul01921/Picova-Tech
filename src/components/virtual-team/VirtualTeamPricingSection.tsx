import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock, Sparkles } from "lucide-react";
import {
  virtualTeamPlans,
  virtualTeamPricingNotes,
  virtualTeamTrial,
} from "@/data/virtual-team";
import { SectionHeading } from "@/components/common/SectionHeading";
import { cn } from "@/lib/utils";

export function VirtualTeamPricingSection() {
  return (
    <section
      id="virtual-team-pricing"
      className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#08142B] py-12 md:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute -left-24 top-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(22,217,232,0.1)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.1)_0%,transparent_70%)]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="05 · Virtual Team Pricing"
            title={
              <>
                Your Digital Team.{" "}
                <span className="text-brand-gradient">One Simple Monthly Plan.</span>
              </>
            }
          />

          <p className="max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
            Get flexible access to skilled developers, designers, marketing
            specialists, and automation experts without the overhead of hiring a
            full-time team.
          </p>
        </div>

        {/* 3 Monthly Plan Cards */}
        <div className="mt-8 grid gap-5 lg:mt-9 lg:grid-cols-3 lg:gap-6">
          {virtualTeamPlans.map((plan) => (
            <article
              key={plan.id}
              className={cn(
                "relative flex h-full flex-col overflow-hidden rounded-[2rem] border p-7 transition-colors duration-300 sm:p-8",
                plan.recommended
                  ? "border-cyan/55 bg-gradient-to-b from-[#0E2042] via-[#08142B] to-[#050B1C] shadow-[0_24px_80px_rgba(22,217,232,0.12)]"
                  : "border-white/[0.1] bg-[#050B1C]/80 hover:border-white/20"
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-bold text-white">
                  {plan.name}
                </h3>
                {plan.badge ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/45 bg-cyan/15 px-3 py-1 font-mono text-[0.62rem] font-medium uppercase tracking-[0.16em] text-cyan">
                    <Sparkles className="h-3 w-3" />
                    {plan.badge}
                  </span>
                ) : null}
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {plan.tagline}
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {plan.priceLabel}
                </span>
                <span className="text-sm text-ink-muted">/month</span>
              </div>

              <p className="mt-2.5 inline-flex items-center gap-2 text-sm font-medium text-cyan">
                <Clock className="h-4 w-4 shrink-0" />
                <span>{plan.hoursLabel}</span>
              </p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/[0.08] pt-6 text-sm text-ink-soft">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/contact?service=Virtual+Team&package=${encodeURIComponent(plan.id)}`}
                className={cn(
                  "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all",
                  plan.recommended
                    ? "bg-gradient-to-r from-[#2563EB] to-[#16D9E8] text-white hover:brightness-110"
                    : "border border-white/15 bg-white/[0.04] text-white hover:border-cyan/45 hover:bg-cyan/10"
                )}
              >
                <span>{plan.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>

        {/* $49 Trial Banner */}
        <div className="mt-6 overflow-hidden rounded-[2rem] border border-cyan/30 bg-gradient-to-r from-[#0D1F40] via-[#08142B] to-[#1A1338] p-6 sm:p-7">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan/35 bg-cyan/12 px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-cyan">
                {virtualTeamTrial.duration} · {virtualTeamTrial.hours}
              </span>
              <h3 className="mt-3.5 font-display text-2xl font-bold text-white sm:text-3xl">
                {virtualTeamTrial.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-ink-soft sm:text-base">
                {virtualTeamTrial.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact?service=Virtual+Team&package=Trial"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110"
              >
                <span>{virtualTeamTrial.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Conditions & Secondary Link */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center">
          <p className="max-w-3xl text-xs leading-relaxed text-ink-dim">
            {virtualTeamPricingNotes.allocationNote}{" "}
            {virtualTeamPricingNotes.exclusionNote}
          </p>

          <Link
            href="/virtual-team"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-cyan transition-colors hover:text-white"
          >
            <span>Explore All Virtual Team Benefits</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
