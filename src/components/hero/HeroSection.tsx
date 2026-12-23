"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatedButton } from "@/components/common/AnimatedButton";
import { PicovaMark } from "@/components/brand/PicovaMark";
import { siteConfig } from "@/data/site";

const Hero3DScene = dynamic(
  () => import("@/components/hero/Hero3DScene").then((mod) => mod.Hero3DScene),
  {
    ssr: false,
    loading: () => (
      <div className="relative flex h-[390px] w-full items-center justify-center sm:h-[500px] lg:h-[640px]">
        <div className="absolute h-64 w-64 rounded-full bg-cyan/15 blur-[90px]" />
        <div className="relative flex items-center justify-center rounded-[2.5rem] border border-white/10 bg-[#0D1B35]/50 p-12 backdrop-blur-xl">
          <PicovaMark size={132} />
        </div>
      </div>
    ),
  }
);

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] w-full overflow-x-clip bg-[#050B1C] pb-14 pt-28 sm:pt-32 lg:flex lg:items-center lg:pb-16 lg:pt-24">
      {/* Subtle architectural grid & controlled radial depth */}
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
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#0D1B35]/75 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              <span className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-soft sm:text-[0.68rem] sm:tracking-[0.22em]">
                <span className="sm:hidden">Creative Tech · {siteConfig.location}</span>
                <span className="hidden sm:inline">Creative Technology Agency · {siteConfig.location}</span>
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-[clamp(2.85rem,5.7vw,5.15rem)] font-bold leading-[0.98] tracking-[-0.04em] text-white"
            >
              We Build{" "}
              <span className="text-brand-gradient">Digital Experiences</span>{" "}
              That Move Businesses Forward.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[1.12rem]"
            >
              We combine creativity, technology, and strategic thinking to
              transform ambitious ideas into powerful digital solutions.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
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

            {/* Restrained positioning ribbon */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.44 }}
              className="mt-11 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-dim"
            >
              <span className="text-ink-soft">{siteConfig.tagline}</span>
              <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <Link href="/services/web-development" className="hover:text-cyan transition-colors">Web</Link>
                <span>·</span>
                <Link href="/services/mobile-app-development" className="hover:text-cyan transition-colors">Mobile</Link>
                <span>·</span>
                <Link href="/services/custom-software-development" className="hover:text-cyan transition-colors">Software</Link>
                <span>·</span>
                <Link href="/services/ui-ux-design" className="hover:text-cyan transition-colors">UI/UX</Link>
                <span>·</span>
                <Link href="/services/ai-automation" className="hover:text-cyan transition-colors">AI</Link>
              </div>
            </motion.div>
          </div>

          {/* Right interactive 3D capability ecosystem */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-w-0 lg:col-span-6"
          >
            <Hero3DScene />
          </motion.div>
        </div>

        {/* Calm scroll prompt */}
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
            Est. {siteConfig.established} · Interactive 3D Ecosystem
          </p>
        </div>
      </div>
    </section>
  );
}
