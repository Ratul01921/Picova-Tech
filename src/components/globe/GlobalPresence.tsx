"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight, Globe2 } from "lucide-react";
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
      <div className="flex h-[400px] w-full items-center justify-center sm:h-[520px] lg:h-[600px]">
        <div className="flex h-64 w-64 items-center justify-center rounded-full border border-cyan/20 bg-[#08142B]/80">
          <Globe2 className="h-16 w-16 animate-pulse text-cyan/50" />
        </div>
      </div>
    ),
  }
);

export function GlobalPresence() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState<string>("bangladesh");
  const [shouldLoadGlobe, setShouldLoadGlobe] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const selectedMarket =
    marketLocations.find((m) => m.id === selectedId) ?? marketLocations[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadGlobe(true);
          obs.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    const btn = scrollerRef.current?.querySelector<HTMLButtonElement>(
      `[data-market-id="${id}"]`
    );
    btn?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  const scrollRail = (dir: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: dir * 260, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="global-presence"
      className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#08142B] py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-20 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(22,217,232,0.09)_0%,transparent_70%)]" />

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
              Drag the globe, tap any glowing marker, or scroll through our 12
              configured markets below — anchored in{" "}
              <span className="text-ink-soft">Bangladesh</span> with 11 proposed
              international markets.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Interactive 3D Globe + Scrollable 12-Country Selector */}
          <div className="min-w-0 lg:col-span-7">
            {shouldLoadGlobe ? (
              <GlobeCanvas selectedId={selectedId} onSelect={handleSelect} />
            ) : (
              <div className="flex h-[400px] w-full items-center justify-center sm:h-[520px] lg:h-[600px]">
                <div className="flex h-64 w-64 items-center justify-center rounded-full border border-cyan/20 bg-[#08142B]/80">
                  <Globe2 className="h-16 w-16 text-cyan/50" />
                </div>
              </div>
            )}

            {/* Horizontally scrollable 12-country selector with subtle edge fades */}
            <div className="mt-3 flex items-center gap-2 border-t border-white/[0.07] pt-5">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll countries left"
                className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-ink-muted transition-colors hover:border-cyan/45 hover:text-white sm:inline-flex"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_4%,black_96%,transparent_100%)]">
                <div
                  ref={scrollerRef}
                  role="tablist"
                  aria-label="Select country on globe"
                  className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-2 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {marketLocations.map((market) => {
                    const active = market.id === selectedId;
                    return (
                      <button
                        key={market.id}
                        type="button"
                        role="tab"
                        data-market-id={market.id}
                        aria-selected={active}
                        title={market.country}
                        onClick={() => handleSelect(market.id)}
                        className={cn(
                          "inline-flex shrink-0 snap-center items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200",
                          active
                            ? "border-cyan/60 bg-cyan/14 text-white shadow-[0_0_20px_rgba(22,217,232,0.16)]"
                            : "border-white/10 bg-white/[0.025] text-ink-muted hover:border-white/25 hover:text-white"
                        )}
                      >
                        <CountryFlag code={market.code} size={15} />
                        <span>{market.shortLabel}</span>
                        {market.isHomeBase ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll countries right"
                className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-ink-muted transition-colors hover:border-cyan/45 hover:text-white sm:inline-flex"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Country Info Panel */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <CountryInfoPanel
              market={selectedMarket}
              isDefault={selectedId === "bangladesh"}
              onReset={() => handleSelect("bangladesh")}
            />

            <p className="text-xs leading-relaxed text-ink-dim">
              Bangladesh is Picova Tech&apos;s verified home base. All other 11
              countries are proposed/addressable international markets — not
              verified offices or active client locations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
