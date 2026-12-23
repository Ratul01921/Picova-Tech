"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Leaf, ShoppingBag, Sparkles } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

function ProjectShowcaseVisual({ project }: { project: ProjectItem }) {
  if (project.visualType === "picobazar") {
    return (
      <div className="relative mx-auto w-full pb-4 sm:pb-8">
        <div className="overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#060E21] shadow-[0_32px_90px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0B1730] px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-cyan/70" />
            </div>
            <span className="rounded-full border border-white/10 bg-[#050B1C] px-4 py-1 font-mono text-[0.65rem] text-ink-muted">
              picobazar.com
            </span>
            <span className="hidden font-mono text-[0.62rem] text-cyan sm:inline">
              LIVE
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A152B]">
            <Image
              src={project.desktopPreview}
              alt={`${project.title} multi-category online marketplace`}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050B1C]/90 via-[#050B1C]/45 to-transparent" />
            <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 shadow-lg">
                  <Image
                    src="/projects/picobazar-logo.png"
                    alt="Picobazar logo"
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                  <span className="font-display text-xs font-bold text-[#0E172A]">
                    Picobazar
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#050B1C]/75 px-3 py-1 text-[0.65rem] text-white backdrop-blur-md">
                  <ShoppingBag className="h-3 w-3 text-cyan" />
                  Cart · COD
                </span>
              </div>

              <div className="max-w-[270px]">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-cyan">
                  Official Tech Partner
                </p>
                <p className="mt-1.5 font-display text-xl font-bold leading-tight text-white sm:text-2xl">
                  Five Everyday Categories. One Trusted Store.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping mobile device preview */}
        <div className="absolute -bottom-1 right-3 hidden w-[144px] overflow-hidden rounded-[1.5rem] border-2 border-[#1E345A] bg-[#050B1C] shadow-[0_24px_55px_rgba(0,0,0,0.75)] sm:block md:right-7 md:w-[158px]">
          <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-white/20" />
          <div className="relative mt-2 aspect-[9/14] w-full overflow-hidden">
            <Image
              src={project.mobilePreview}
              alt={`${project.title} mobile storefront`}
              fill
              sizes="165px"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050B1C] via-[#050B1C]/85 to-transparent p-2.5">
              <p className="text-[0.62rem] font-semibold text-white">Cash on Delivery</p>
              <p className="text-[0.55rem] text-cyan">Bangladesh</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "jamdani") {
    return (
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#060E21] shadow-[0_32px_90px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0B1730] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-orange" />
          </div>
          <span className="rounded-full border border-white/10 bg-[#050B1C] px-4 py-1 font-mono text-[0.65rem] text-ink-muted">
            jamdaniartistry.com
          </span>
          <span className="hidden font-mono text-[0.62rem] text-orange sm:inline">
            LIVE
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <Image
            src={project.desktopPreview}
            alt="Jamdani Artistry handwoven Jamdani saree storefront"
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B1C] via-[#050B1C]/52 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6 sm:gap-4">
            <div className="min-w-0">
              <span className="inline-block whitespace-nowrap rounded-full border border-orange/35 bg-[#050B1C]/85 px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#FFB076] backdrop-blur-md sm:text-[0.64rem]">
                Heritage E-Commerce
              </span>
              <p className="mt-2 font-display text-lg font-bold leading-tight text-white [text-shadow:0_2px_12px_rgba(5,11,28,0.85)] sm:text-2xl">
                Authentic Handwoven Jamdani
              </p>
            </div>
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#050B1C]/75 text-orange backdrop-blur-md">
              <Sparkles className="h-5 w-5" />
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-teal/25 bg-[#05141B] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.6)] sm:p-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_82%_18%,rgba(0,201,167,0.32),transparent_60%),radial-gradient(ellipse_60%_60%_at_12%_88%,rgba(22,217,232,0.18),transparent_65%)]" />
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative flex items-center justify-between">
        <span className="rounded-full border border-teal/35 bg-[#05141B]/85 px-3.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-teal">
          Facebook Brand Page
        </span>
        <span className="font-mono text-[0.65rem] text-ink-muted">
          fb.com/naturalcurebd2026
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/14 bg-[#071B24]/90 p-5 backdrop-blur-md sm:p-6">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal to-cyan text-[#041418]">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-xl font-bold text-white">
                Natural Cure BD
              </p>
              <p className="text-xs text-teal">
                Natural Wellness · Digital Brand Presence
              </p>
            </div>
          </div>
          <span className="hidden rounded-full border border-teal/30 bg-teal/15 px-3.5 py-1.5 text-xs font-semibold text-white sm:inline-block">
            Message Page
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {["Brand Identity", "Content Direction", "Direct Discovery"].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-white/[0.07] bg-[#050F16] p-3"
            >
              <div className="h-9 rounded-lg bg-gradient-to-br from-teal/28 to-cyan/10" />
              <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-wider text-ink-muted">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface ProjectSlideProps {
  project: ProjectItem;
  index: number;
  total: number;
  direction: number;
}

export function ProjectSlide({ project, index, total, direction }: ProjectSlideProps) {
  return (
    <motion.div
      key={project.id}
      custom={direction}
      initial={{ opacity: 0, x: direction >= 0 ? 52 : -52, scale: 0.985 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: direction >= 0 ? -48 : 48, scale: 0.985 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
    >
      {/* Large Cinematic Preview */}
      <div className="min-w-0 lg:col-span-7">
        <ProjectShowcaseVisual project={project} />
      </div>

      {/* Editorial Project Narrative */}
      <div className="min-w-0 lg:col-span-5">
        <div className="flex items-center justify-between gap-4">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.18em]"
            style={{ color: project.accent }}
          >
            {project.partnershipLabel}
          </span>
          <span className="font-mono text-xs text-ink-dim">
            0{index + 1} / 0{total}
          </span>
        </div>

        <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {project.title}
        </h3>

        <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-ink-dim">
          {project.category}
        </p>

        <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-ink-soft"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={project.caseStudyUrl}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#050B1C] transition-colors hover:bg-cyan"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <a
            href={project.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-cyan"
          >
            <span>{project.liveLabel}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
