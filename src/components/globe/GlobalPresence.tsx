"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Globe2 } from "lucide-react";
import { marketLocations } from "@/data/markets";
import { CountryFlag } from "@/components/common/CountryFlag";
import { CountryInfoPanel } from "@/components/globe/CountryInfoPanel";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const GlobeCanvas = dynamic(
  () => import("@/components/globe/GlobeCanvas").then((mod) => mod.GlobeCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] w-full items-center justify-center sm:h-[490px] lg:h-[580px]">
        <div className="flex h-64 w-64 items-center justify-center rounded-full border border-cyan/20 bg-[#08142B]/80">
          <Globe2 className="h-16 w-16 animate-pulse text-cyan/50" />
        </div>
      </div>
    ),
  }
);

export function GlobalPresence() {
  const [selectedId, setSelectedId] = useState<string>("bangladesh");
  const selectedMarket =
    marketLocations.find((m) => m.id === selectedId) ?? marketLocations[0];

  return (
    <section
      id="global-presence"
      className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#08142B] py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-20 h-[480px] w-[480px] rounded-full bg-[#16D9E8]/8 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <SectionHeading
              eyebrow="02 · Global Presence"
              title={
                <>
                  Local Roots.{" "}
                  <span className="text-brand-gradient">Global Possibilities.</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              Creating digital solutions for ambitious businesses across borders.
              Drag the globe, tap any glowing marker, or choose a location below
              to explore our home base and{" "}
              <span className="text-ink-soft">proposed future target markets</span>.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Interactive 3D Globe + Minimal Horizontal Selector Below */}
          <div className="min-w-0 lg:col-span-7">
            <div className="relative overflow-hidden">
              <GlobeCanvas selectedId={selectedId} onSelect={setSelectedId} />
            </div>

            {/* Minimal horizontal country selector directly below globe */}
            <div
              role="tablist"
              aria-label="Select country on globe"
              className="mt-3 flex flex-wrap items-center justify-center gap-2 border-t border-white/[0.07] pt-5"
            >
              {marketLocations.map((market) => {
                const active = market.id === selectedId;
                const shortName =
                  market.id === "uae"
                    ? "UAE"
                    : market.id === "united-states"
                      ? "United States"
                      : market.id === "united-kingdom"
                        ? "UK"
                        : market.country;
                return (
                  <button
                    key={market.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={market.country}
                    onClick={() => setSelectedId(market.id)}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200",
                      active
                        ? "border-cyan/60 bg-cyan/14 text-white shadow-[0_0_20px_rgba(22,217,232,0.16)]"
                        : "border-white/10 bg-white/[0.025] text-ink-muted hover:border-white/25 hover:text-white"
                    )}
                  >
                    <CountryFlag code={market.code} size={15} />
                    <span>{shortName}</span>
                    {market.isHomeBase ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Country Info Panel */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <CountryInfoPanel
              market={selectedMarket}
              isDefault={selectedId === "bangladesh"}
              onReset={() => setSelectedId("bangladesh")}
            />

            <p className="text-xs leading-relaxed text-ink-dim">
              Bangladesh is Picova Tech&apos;s verified home base. United States,
              United Kingdom, Canada, Australia, and United Arab Emirates are
              proposed future target markets — not active international offices or
              claimed client locations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
