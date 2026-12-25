"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatedButton } from "@/components/common/AnimatedButton";
import { Hero3DScene } from "@/components/hero/Hero3DScene";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] w-full overflow-x-clip bg-[#050B1C] pb-14 pt-28 sm:pt-32 lg:flex lg:items-center lg:pb-16 lg:pt-24">
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_75%_65%_at_55%_42%,#000_25%,transparent_100%)]" />
      <div className="pointer-events-none absolute -left-32 top-24 h-[460px] w-[460px] rounded-full bg-[#2563EB]/14 blur-[140px]" />
      <div className="pointer-events-none absolute right-0 top-12 h-[420px] w-[420px] rounded-full bg-[#8B5CF6]/12 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* Left commanding editorial headline */}
          <div className="relative z-10 min-w-0 lg:col-span-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#0D1B35]/75 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              <span className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-soft sm:text-[0.68rem] sm:tracking-[0.22em]">
                <span className="sm:hidden">Design · Develop · Automate · Grow</span>
                <span className="hidden sm:inline">Digital Technology Agency · {siteConfig.location}</span>
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-[clamp(2.35rem,4.35vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.038em] text-white"
            >
              Design. Develop.{" "}
              <span className="text-brand-gradient">Automate.</span>
              <br />
              Grow Your Business.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[1.1rem]"
            >
              From websites and mobile applications to custom software,
              intelligent automation, digital design, and marketing, we build
              connected digital solutions that help businesses move forward.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <AnimatedButton href="/contact" variant="primary">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </AnimatedButton>

              <AnimatedButton href="/projects" variant="ghost">
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </AnimatedButton>
            </motion.div>

            {/* Focused service positioning ribbon */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.68, delay: 0.36 }}
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-[0.68rem] uppercase tracking-[0.17em] text-ink-dim"
            >
              <Link href="/services/web-development" className="text-ink-soft transition-colors hover:text-cyan">
                Shopify
              </Link>
              <span>·</span>
              <Link href="/services/web-development" className="text-ink-soft transition-colors hover:text-cyan">
                WordPress
              </Link>
              <span>·</span>
              <Link href="/services/web-development" className="transition-colors hover:text-cyan">
                Custom Web
              </Link>
              <span>·</span>
              <Link href="/services/custom-software-development" className="transition-colors hover:text-cyan">
                Software
              </Link>
              <span>·</span>
              <Link href="/services/digital-marketing" className="transition-colors hover:text-cyan">
                Digital Marketing
              </Link>
            </motion.div>
          </div>

          {/* Right eagerly initialized interactive 3D ecosystem */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-w-0 lg:col-span-6"
          >
            <Hero3DScene />
          </motion.div>
        </div>

        <div className="mt-4 hidden items-center justify-between lg:flex">
          <a
            href="#global-presence"
            className="group inline-flex items-center gap-2.5 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ink-dim transition-colors hover:text-cyan"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 transition-colors group-hover:border-cyan/40">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
            <span>Scroll to explore</span>
          </a>

          <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ink-dim">
            {siteConfig.tagline}
          </p>
        </div>
      </div>
    </section>
  );
}
