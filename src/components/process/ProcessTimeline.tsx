"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const stages = [
  {
    number: "01",
    title: "Discover",
    short: "Goals & Context",
    detail:
      "We start with an honest conversation about your business goals, target audience, core challenges, and budget — aligning on what truly matters before planning begins.",
    accent: "#16D9E8",
  },
  {
    number: "02",
    title: "Plan & Design",
    short: "Flows & Interface",
    detail:
      "We map out clear information architecture, scope, milestones, and refined visual direction so you can inspect the experience before engineering starts.",
    accent: "#2563EB",
  },
  {
    number: "03",
    title: "Develop",
    short: "Clean Engineering",
    detail:
      "We craft semantic, responsive, maintainable code across desktop, tablet, and mobile — uniting smooth interactions with dependable performance.",
    accent: "#8B5CF6",
  },
  {
    number: "04",
    title: "Test & Refine",
    short: "Polish & Verify",
    detail:
      "Every layout, interactive state, form flow, and viewport breakpoint is checked carefully so edge cases are tightened prior to launch.",
    accent: "#A855F7",
  },
  {
    number: "05",
    title: "Launch & Support",
    short: "Ship & Evolve",
    detail:
      "We launch cleanly and stay available for refinements, updates, and next-phase improvements as your product and audience grow.",
    accent: "#FF8738",
  },
];

export function ProcessTimeline() {
  const desktopRailRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sectionRef.current || !desktopRailRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        desktopRailRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "center 55%",
            scrub: 0.45,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = stages[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#08142B] py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="08 · Process"
              title={
                <>
                  Simple Process.{" "}
                  <span className="text-ink-muted">Clear Communication.</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.08}>
            <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
              Five transparent stages keeping your idea moving smoothly from
              initial discovery through launch and long-term care.
            </p>
          </Reveal>
        </div>

        {/* Horizontal Connected Timeline — Desktop */}
        <div className="mt-16 hidden lg:block">
          <div className="relative">
            {/* Base track */}
            <div className="absolute left-[10%] right-[10%] top-[22px] h-px bg-white/12" />
            {/* Scroll-driven glowing track */}
            <div
              ref={desktopRailRef}
              style={{ transformOrigin: "left center" }}
              className="absolute left-[10%] right-[10%] top-[22px] h-[2px] bg-gradient-to-r from-cyan via-violet to-orange"
            />

            <div className="relative grid grid-cols-5 gap-4">
              {stages.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className="group flex flex-col items-center text-center outline-none"
                  >
                    <span
                      className={cn(
                        "relative z-10 flex h-11 w-11 items-center justify-center rounded-full border font-mono text-xs font-medium transition-all duration-300",
                        isActive
                          ? "scale-110 border-white/50 bg-[#0D1B35] text-white"
                          : "border-white/15 bg-[#050B1C] text-ink-muted group-hover:border-white/35 group-hover:text-white"
                      )}
                      style={{
                        boxShadow: isActive ? `0 0 26px ${stage.accent}88` : "none",
                        borderColor: isActive ? stage.accent : undefined,
                      }}
                    >
                      {stage.number}
                    </span>

                    <span
                      className={cn(
                        "mt-5 font-display text-lg font-bold transition-colors",
                        isActive ? "text-white" : "text-ink-muted group-hover:text-white"
                      )}
                    >
                      {stage.title}
                    </span>
                    <span className="mt-1 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-ink-dim">
                      {stage.short}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Stage Showcase Panel */}
          <div className="mt-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[2rem] border border-white/[0.1] bg-[#050B1C]/85 p-10"
              >
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-18 blur-[80px]"
                  style={{ backgroundColor: current.accent }}
                />

                <div className="relative grid items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <span
                      className="font-mono text-xs uppercase tracking-[0.22em]"
                      style={{ color: current.accent }}
                    >
                      Stage {current.number} of 05
                    </span>
                    <h3 className="mt-2 font-display text-3xl font-bold text-white">
                      {current.title}
                    </h3>
                  </div>

                  <p className="text-base leading-relaxed text-ink-soft lg:col-span-8">
                    {current.detail}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Connected Vertical Timeline — Mobile & Tablet */}
        <div className="relative mt-12 pl-9 lg:hidden">
          <div className="absolute bottom-8 left-[13px] top-8 w-px bg-gradient-to-b from-cyan via-violet to-orange" />
          <div className="space-y-6">
            {stages.map((stage) => (
              <div
                key={stage.number}
                className="relative rounded-2xl border border-white/[0.08] bg-[#050B1C]/75 p-5"
              >
                <span
                  className="absolute -left-[2.25rem] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#08142B]"
                  style={{
                    backgroundColor: stage.accent,
                    boxShadow: `0 0 14px ${stage.accent}`,
                  }}
                />
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-xs uppercase tracking-[0.2em]"
                    style={{ color: stage.accent }}
                  >
                    {stage.number}
                  </span>
                  <span className="font-mono text-[0.65rem] text-ink-dim">
                    {stage.short}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
