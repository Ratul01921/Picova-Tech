"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PicovaMark } from "@/components/brand/PicovaMark";
import { siteConfig } from "@/data/site";

const HeroCanvas = dynamic(
  () => import("@/components/three/HeroCanvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="relative flex h-[360px] w-full items-center justify-center sm:h-[460px] lg:h-[600px]">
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
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#050B1C] pb-16 pt-28 sm:pt-32 lg:flex lg:items-center lg:pb-20 lg:pt-28">
      {/* Subtle architectural grid & controlled radial depth */}
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_55%_42%,#000_25%,transparent_100%)]" />
      <div className="pointer-events-none absolute -left-32 top-24 h-[420px] w-[420px] rounded-full bg-[#2563EB]/14 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-10 h-[380px] w-[380px] rounded-full bg-[#8B5CF6]/12 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left editorial headline */}
          <div className="relative z-10 lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#0D1B35]/70 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ink-soft">
                Established {siteConfig.established} · {siteConfig.location}
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.035em] text-white"
            >
              We Build{" "}
              <span className="text-brand-gradient">Digital Experiences</span>{" "}
              That Move Businesses Forward.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[1.1rem]"
            >
              We combine creativity, technology, and strategic thinking to
              transform ambitious ideas into powerful digital solutions.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(37,99,235,0.3)] transition-all duration-300 hover:brightness-110 sm:text-base"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </MagneticButton>

              <Link
                href="/projects"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-ink-soft backdrop-blur-sm transition-all duration-300 hover:border-cyan/40 hover:bg-white/[0.07] hover:text-white sm:text-base"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Subtle editorial capability ribbon — zero fabricated metrics */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-ink-dim"
            >
              <span className="text-ink-soft">{siteConfig.tagline}</span>
              <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
              <span>Web · Apps · Software · UI/UX · AI</span>
            </motion.div>
          </div>

          {/* Right interactive 3D geometric P sculpture */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6 xl:col-span-6"
          >
            <HeroCanvas />
          </motion.div>
        </div>

        {/* Calm scroll indicator */}
        <div className="mt-8 hidden items-center justify-between lg:flex">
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
            Move cursor to interact with sculpture
          </p>
        </div>
      </div>
    </section>
  );
}
