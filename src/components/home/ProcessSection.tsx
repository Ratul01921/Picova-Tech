"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    title: "Discover",
    caption: "Understand your idea, users, and goals.",
    detail:
      "We start with a direct conversation about what you want to achieve, who your audience is, and what practical constraints matter most.",
    accent: "#16D9E8",
  },
  {
    number: "02",
    title: "Plan & Design",
    caption: "Shape structure, flows, and visual craft.",
    detail:
      "Before building, we map clear pages, scope, milestones, and intuitive interface direction so you can see the path ahead.",
    accent: "#2563EB",
  },
  {
    number: "03",
    title: "Develop",
    caption: "Build clean, responsive, maintainable systems.",
    detail:
      "Our engineering brings the design to life across desktop, tablet, and mobile with semantic code and thoughtful interactions.",
    accent: "#8B5CF6",
  },
  {
    number: "04",
    title: "Test & Refine",
    caption: "Polish usability, speed, and edge cases.",
    detail:
      "We verify layouts, interactive states, forms, and performance across screen sizes — tightening every detail before launch.",
    accent: "#A855F7",
  },
  {
    number: "05",
    title: "Launch & Support",
    caption: "Ship confidently and improve over time.",
    detail:
      "Once live, we help ensure a smooth rollout and remain available for updates, refinements, and future iterations.",
    accent: "#FF8738",
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sectionRef.current || !progressLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68%",
            end: "bottom 72%",
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#08142B] py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-32">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
                08 · Process
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.2rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
                Simple Process.{" "}
                <span className="text-ink-muted">Clear Communication.</span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
                We keep every engagement transparent and grounded in practical
                milestones — so there are no surprises between idea and launch.
              </p>

              {/* Compact phase progress indicator */}
              <div className="mt-8 hidden rounded-2xl border border-white/[0.08] bg-[#050B1C]/70 p-6 lg:block">
                <div className="flex items-center justify-between">
                  <p
                    className="font-mono text-xs uppercase tracking-[0.2em]"
                    style={{ color: steps[activeIndex].accent }}
                  >
                    Phase {steps[activeIndex].number} of 0{steps.length}
                  </p>
                  <span className="font-mono text-xs text-ink-dim">
                    {steps[activeIndex].title}
                  </span>
                </div>
                <div className="mt-4 flex gap-1.5">
                  {steps.map((s, i) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Highlight step ${s.number}: ${s.title}`}
                      className="h-1.5 flex-1 rounded-full transition-colors duration-300"
                      style={{
                        backgroundColor:
                          i <= activeIndex ? steps[activeIndex].accent : "rgba(255,255,255,0.1)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div ref={sectionRef} className="relative pl-9 lg:col-span-7 lg:pl-12">
            {/* Static base vertical rail aligned cleanly with dot centers */}
            <div className="absolute bottom-12 left-3 top-10 w-px bg-white/10 lg:left-4" />
            {/* Scroll-driven animated progress line */}
            <div
              ref={progressLineRef}
              style={{ transformOrigin: "top center" }}
              className="absolute bottom-12 left-3 top-10 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-cyan via-violet to-orange lg:left-4"
            />

            <div className="space-y-6">
              {steps.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <Reveal key={step.number} delay={0.05 * idx}>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        "group relative w-full rounded-2xl border p-6 text-left transition-all duration-300 sm:p-7",
                        isActive
                          ? "border-white/25 bg-[#0D1B35]/90"
                          : "border-white/[0.07] bg-[#050B1C]/55 hover:border-white/15"
                      )}
                    >
                      {/* Timeline node dot */}
                      <span
                        className={cn(
                          "absolute -left-[2.1rem] top-8 h-3.5 w-3.5 rounded-full border-2 border-[#08142B] transition-transform duration-300 lg:-left-[2.6rem]",
                          isActive ? "scale-125" : "scale-100"
                        )}
                        style={{
                          backgroundColor: isActive ? step.accent : "#324972",
                          boxShadow: isActive ? `0 0 18px ${step.accent}` : "none",
                        }}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="font-mono text-xs uppercase tracking-[0.22em]"
                          style={{ color: step.accent }}
                        >
                          {step.number}
                        </span>
                        <span className="text-xs text-ink-dim">
                          {step.caption}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                        {step.detail}
                      </p>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
