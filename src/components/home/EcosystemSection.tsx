"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ecosystemGroups } from "@/data/ecosystem";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function EcosystemSection() {
  const [activeId, setActiveId] = useState(ecosystemGroups[0].id);
  const active =
    ecosystemGroups.find((g) => g.id === activeId) ?? ecosystemGroups[0];

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#050B1C] py-24 lg:py-32">
      <div className="pointer-events-none absolute right-[-8%] top-28 h-[360px] w-[360px] rounded-full bg-[#2563EB]/10 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              07 · Technology Ecosystem
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Modern Foundations.{" "}
              <span className="text-accent-gradient">Built for Longevity.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              We choose practical, well-supported technologies matched to each
              project&apos;s scope — balancing performance, maintainability, and
              future growth.
            </p>
          </Reveal>
        </div>

        {/* Category selector tabs */}
        <div
          role="tablist"
          aria-label="Technology ecosystem categories"
          className="mt-12 flex flex-wrap gap-2.5"
        >
          {ecosystemGroups.map((group) => {
            const selected = group.id === activeId;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(group.id)}
                className={cn(
                  "relative rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-200",
                  selected
                    ? "border-white/30 bg-[#0D1B35] text-white"
                    : "border-white/[0.08] bg-white/[0.02] text-ink-muted hover:border-white/20 hover:text-white"
                )}
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: selected ? group.accent : "#334A75",
                    }}
                  />
                  {group.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active ecosystem showcase */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 rounded-[2rem] border border-white/[0.09] bg-[#08142B]/80 p-7 sm:p-10 lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between lg:col-span-4">
                <div>
                  <span
                    className="inline-block h-1 w-12 rounded-full"
                    style={{ backgroundColor: active.accent }}
                  />
                  <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {active.caption}
                  </p>
                </div>
                <p className="mt-8 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink-dim">
                  {active.items.length} Core Capabilities
                </p>
              </div>

              <div
                className={cn(
                  "grid gap-4 lg:col-span-8",
                  active.items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
                )}
              >
                {active.items.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.3 }}
                    className="group rounded-2xl border border-white/[0.08] bg-[#050B1C]/75 p-5 transition-colors hover:border-white/25"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg font-semibold text-white">
                        {item.name}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full opacity-70 transition-opacity group-hover:opacity-100"
                        style={{ backgroundColor: active.accent }}
                      />
                    </div>
                    <p className="mt-2 text-sm text-ink-muted">{item.detail}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
