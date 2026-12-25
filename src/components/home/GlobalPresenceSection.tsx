"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, Compass, Globe2, MapPin } from "lucide-react";
import { CountryFlag } from "@/components/common/CountryFlag";
import { marketLocations, universalServiceCategories } from "@/data/markets";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const GlobeCanvas = dynamic(
  () => import("@/components/three/GlobeCanvas").then((mod) => mod.GlobeCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] w-full items-center justify-center sm:h-[460px] lg:h-[540px]">
        <div className="flex h-64 w-64 items-center justify-center rounded-full border border-cyan/20 bg-[#08142B]/80">
          <Globe2 className="h-16 w-16 animate-pulse text-cyan/50" />
        </div>
      </div>
    ),
  }
);

export function GlobalPresenceSection() {
  const [selectedId, setSelectedId] = useState<string>("bangladesh");
  const selectedMarket =
    marketLocations.find((m) => m.id === selectedId) ?? marketLocations[0];

  return (
    <section
      id="global-presence"
      className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#08142B] py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-20 h-[440px] w-[440px] rounded-full bg-[#16D9E8]/8 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              02 · Global Vision
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Local Roots.{" "}
              <span className="text-accent-gradient">Global Possibilities.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              Headquartered in Bangladesh, Picova Tech is designed for digital
              collaboration beyond borders. Drag the globe or select a marker to
              explore our home base and{" "}
              <span className="text-ink-soft">proposed future target markets</span>.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Interactive 3D Globe */}
          <div className="relative min-w-0 overflow-hidden lg:col-span-7">
            <GlobeCanvas selectedId={selectedId} onSelect={setSelectedId} />
            <p className="mt-2 text-center font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink-dim">
              Drag to rotate · Click any glowing marker to inspect
            </p>
          </div>

          {/* Right market controls + floating info panel */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div
              role="tablist"
              aria-label="Select country on globe"
              className="flex flex-wrap gap-2"
            >
              {marketLocations.map((market) => {
                const active = market.id === selectedId;
                return (
                  <button
                    key={market.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(market.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 sm:text-sm",
                      active
                        ? "border-cyan/60 bg-cyan/12 text-white"
                        : "border-white/10 bg-white/[0.03] text-ink-muted hover:border-white/25 hover:text-white"
                    )}
                  >
                    <CountryFlag code={market.code} size={15} />
                    <span>{market.country}</span>
                    {market.isHomeBase ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Active Country Info Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMarket.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8"
              >
                <div
                  className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-20 blur-[60px]"
                  style={{ backgroundColor: selectedMarket.accent }}
                />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.66rem] uppercase tracking-[0.18em]",
                          selectedMarket.isHomeBase
                            ? "border-cyan/40 bg-cyan/12 text-cyan"
                            : "border-violet/35 bg-violet/10 text-[#C9B6FF]"
                        )}
                      >
                        {selectedMarket.isHomeBase ? (
                          <MapPin className="h-3 w-3" />
                        ) : (
                          <Compass className="h-3 w-3" />
                        )}
                        {selectedMarket.statusLabel}
                      </span>

                      <h3 className="mt-4 flex items-center gap-3 font-display text-2xl font-bold text-white sm:text-3xl">
                        <span>{selectedMarket.country}</span>
                      </h3>
                    </div>

                    <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-ink-soft">
                      {selectedMarket.code}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                    {selectedMarket.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-xs text-ink-soft">
                    <Clock className="h-3.5 w-3.5 text-cyan" />
                    <span>{selectedMarket.timezoneNote}</span>
                  </div>

                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-dim">
                      {selectedMarket.isHomeBase
                        ? "Core Services"
                        : "Proposed Focus Areas"}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {universalServiceCategories.map((srv) => (
                        <span
                          key={srv}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-ink-soft"
                        >
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan transition-colors hover:text-white"
                    >
                      <span>Start a conversation</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>

                    {!selectedMarket.isHomeBase ? (
                      <span className="text-[0.7rem] text-ink-dim">
                        No local office claimed
                      </span>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <p className="text-xs leading-relaxed text-ink-dim">
              Note: Bangladesh is Picova Tech&apos;s verified home base. United States,
              United Kingdom, Canada, Australia, and United Arab Emirates represent
              proposed future target markets — not active international offices or
              claimed client locations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
