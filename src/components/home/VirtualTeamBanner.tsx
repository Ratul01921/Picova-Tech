import Link from "next/link";
import { ArrowRight, Check, Headphones } from "lucide-react";
import { virtualTeamPlans, virtualTeamTrial } from "@/data/virtual-team";

const highlights = [
  "Shopify & WooCommerce support",
  "Reels, posts & Google Ads",
  "One contact person · Dhaka team",
];

export function VirtualTeamBanner() {
  return (
    <section
      id="virtual-team"
      className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#08142B] py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute -left-24 top-1/2 h-[320px] w-[320px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(22,217,232,0.12)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute right-0 top-0 h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.11)_0%,transparent_70%)]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan/20 bg-gradient-to-br from-[#0D1B35]/95 via-[#08142B]/90 to-[#050B1C] p-7 sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-cyan">
                <Headphones className="h-3.5 w-3.5" />
                <span>New Monthly Service</span>
              </div>

              <h2 className="mt-4 font-display text-[clamp(1.7rem,3vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                Your Virtual Team for{" "}
                <span className="text-brand-gradient">Online Stores.</span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                Shopify, WordPress, custom web development, UI/UX, AI
                automation, and digital marketing — handled by one team. From{" "}
                {virtualTeamPlans[0].priceLabel}/month — or try us for 2 weeks (
                {virtualTeamTrial.hours}) for {virtualTeamTrial.priceLabel}.
              </p>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-soft sm:text-sm">
                {highlights.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-cyan" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
              <Link
                href="/virtual-team"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110"
              >
                <span>Explore Virtual Team</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact?service=Virtual+Team&package=Trial"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-ink-soft transition-colors hover:border-cyan/40 hover:text-white"
              >
                {virtualTeamTrial.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
