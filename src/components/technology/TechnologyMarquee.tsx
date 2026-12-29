"use client";

import { techMarqueeRows } from "@/data/technologies";
import { TechnologyLogo } from "@/components/technology/TechnologyLogo";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function TechnologyMarquee() {
  return (
    <section
      id="technology"
      className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#050B1C] py-12 md:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-48 -translate-y-1/2 bg-[radial-gradient(ellipse_55%_60%_at_50%_50%,rgba(22,217,232,0.06),transparent_75%)]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="08 · Technology"
            title={
              <>
                Powered by{" "}
                <span className="text-brand-gradient">Modern Technology.</span>
              </>
            }
          />
        </Reveal>
      </div>

      {/* Pure logo-only infinite seamless marquee rows with edge fade masks */}
      <div className="relative mt-9 space-y-4 [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_88%,transparent_100%)] sm:mt-10 sm:space-y-5">
        {techMarqueeRows.map((row) => {
          // Duplicate sequence cleanly so -50% transform loops with zero gap
          const loopItems = [...row.items, ...row.items];
          return (
            <div key={row.id} className="marquee-row overflow-hidden">
              <div
                className={cn(
                  "marquee-track",
                  row.direction === "ltr" ? "marquee-track-ltr" : "marquee-track-rtl"
                )}
                style={
                  {
                    "--marquee-duration": `${row.durationSeconds}s`,
                  } as React.CSSProperties
                }
              >
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    className="flex shrink-0 items-center"
                  >
                    {loopItems.map((item, idx) => (
                      <TechnologyLogo
                        key={`${row.id}-${dup}-${idx}`}
                        item={item}
                        decorative={dup === 1}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
