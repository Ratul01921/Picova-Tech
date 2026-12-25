"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Leaf, ShoppingBag, Sparkles } from "lucide-react";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/motion/Reveal";

export function PicobazarMockup() {
  return (
    <div className="relative mx-auto w-full pt-2 pb-6 sm:pb-10">
      {/* Desktop browser mockup */}
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#060E21] shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0B1730] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan/60" />
          </div>
          <div className="rounded-full border border-white/10 bg-[#050B1C] px-4 py-1 font-mono text-[0.65rem] text-ink-muted">
            picobazar.com
          </div>
          <span className="hidden text-[0.65rem] font-mono text-cyan sm:inline">
            LIVE
          </span>
        </div>

        {/* Storefront interior using real Picobazar banner & logo */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A152B]">
          <Image
            src="/projects/picobazar-banner-sm.webp"
            alt="Picobazar multi-category online marketplace showcase"
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050B1C]/92 via-[#050B1C]/55 to-transparent" />

          <div className="relative flex h-full flex-col justify-between p-5 sm:p-7">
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

            <div className="max-w-[260px]">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-cyan">
                Official Tech Partner
              </p>
              <p className="mt-1.5 font-display text-lg font-bold leading-tight text-white sm:text-2xl">
                Five Everyday Categories. One Trusted Store.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {["Fashion", "Gadgets", "Beauty", "Kids", "Grocery"].map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-white/20 bg-[#050B1C]/65 px-2.5 py-0.5 text-[0.64rem] text-ink-soft backdrop-blur-md"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping mobile phone preview */}
      <div className="absolute -bottom-1 right-3 hidden w-[138px] overflow-hidden rounded-[1.5rem] border-2 border-[#1E345A] bg-[#050B1C] shadow-[0_20px_50px_rgba(0,0,0,0.7)] sm:block md:right-6 md:w-[152px]">
        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-white/20" />
        <div className="relative mt-2 aspect-[9/14] w-full overflow-hidden">
          <Image
            src="/projects/picobazar-banner-sm.webp"
            alt="Picobazar mobile shopping view"
            fill
            sizes="160px"
            className="object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050B1C] via-[#050B1C]/85 to-transparent p-2.5">
            <p className="text-[0.6rem] font-semibold text-white">
              Cash on Delivery
            </p>
            <p className="text-[0.55rem] text-cyan">Anywhere in Bangladesh</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function JamdaniMockup() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#08142B]">
      <Image
        src="/projects/jamdani-1.webp"
        alt="Jamdani Artistry handwoven Jamdani saree storefront"
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050B1C]/95 via-[#050B1C]/25 to-transparent" />
      <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#050B1C]/75 px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#FFD0A8] backdrop-blur-md">
        jamdaniartistry.com
      </div>
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-orange">
            Heritage E-Commerce
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-white">
            Traditional Woven Artistry Online
          </p>
        </div>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#050B1C]/70 text-white backdrop-blur-md">
          <Sparkles className="h-4 w-4 text-orange" />
        </span>
      </div>
    </div>
  );
}

export function NaturalCureMockup() {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl border border-teal/25 bg-[#05141B]">
      {/* Rich botanical studio atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_80%_15%,rgba(0,201,167,0.28),transparent_60%),radial-gradient(ellipse_60%_60%_at_15%_90%,rgba(22,217,232,0.16),transparent_65%)]" />
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-30" />

      {/* Decorative organic botanical silhouette */}
      <svg
        viewBox="0 0 220 220"
        className="pointer-events-none absolute -right-6 -top-4 h-52 w-52 opacity-22"
        aria-hidden="true"
      >
        <path
          d="M190 20 C120 25, 65 72, 42 155 C35 178, 34 196, 36 205 C88 188, 152 145, 182 82 C192 60, 195 36, 190 20 Z"
          fill="none"
          stroke="#00C9A7"
          strokeWidth="1.5"
        />
        <path
          d="M40 198 C82 142, 128 88, 184 26"
          fill="none"
          stroke="#16D9E8"
          strokeWidth="1.2"
          strokeDasharray="4 5"
        />
        <circle cx="118" cy="108" r="4" fill="#00C9A7" />
        <circle cx="82" cy="146" r="3" fill="#16D9E8" />
        <circle cx="152" cy="66" r="3" fill="#00C9A7" />
      </svg>

      {/* Top channel bar */}
      <div className="relative flex items-center justify-between px-5 pt-4">
        <span className="rounded-full border border-teal/35 bg-[#05141B]/80 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-teal backdrop-blur-md">
          Facebook Brand Page
        </span>
        <span className="font-mono text-[0.62rem] text-ink-muted">
          fb.com/naturalcurebd2026
        </span>
      </div>

      {/* Realistic mini social storefront card */}
      <div className="relative m-5 overflow-hidden rounded-2xl border border-white/12 bg-[#071B24]/88 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-gradient-to-r from-teal/20 via-emerald-500/10 to-transparent px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal to-cyan text-[#041418] shadow-lg">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-base font-bold leading-tight text-white">
                Natural Cure BD
              </p>
              <p className="text-[0.7rem] text-teal/90">
                Natural Wellness · Digital Presence
              </p>
            </div>
          </div>
          <span className="hidden rounded-full border border-teal/30 bg-teal/15 px-3 py-1 text-[0.65rem] font-semibold text-white sm:inline-block">
            Message Page
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 p-3.5">
          <div className="rounded-xl border border-white/[0.07] bg-[#050F16] p-2.5">
            <div className="h-8 rounded-lg bg-gradient-to-br from-teal/30 to-cyan/10" />
            <p className="mt-2 font-mono text-[0.58rem] uppercase tracking-wider text-ink-dim">
              Identity
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-[#050F16] p-2.5">
            <div className="h-8 rounded-lg bg-gradient-to-br from-emerald-400/25 to-teal/10" />
            <p className="mt-2 font-mono text-[0.58rem] uppercase tracking-wider text-ink-dim">
              Content
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-[#050F16] p-2.5">
            <div className="h-8 rounded-lg bg-gradient-to-br from-cyan/25 to-blue-500/10" />
            <p className="mt-2 font-mono text-[0.58rem] uppercase tracking-wider text-ink-dim">
              Discovery
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const picobazar = projects[0];
  const secondary = projects.slice(1);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050B1C] py-24 lg:py-32"
    >
      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              05 · Portfolio
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              Selected Work.{" "}
              <span className="text-ink-muted">Real Digital Experiences.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-ink-soft transition-all hover:border-cyan/40 hover:text-white"
            >
              <span>All projects & case studies</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Flagship Full-Width Feature: Picobazar */}
        <Reveal delay={0.08} className="mt-14">
          <div className="group grid items-center gap-10 overflow-hidden rounded-[2rem] border border-white/[0.1] bg-gradient-to-br from-[#0D1B35]/85 via-[#08142B]/90 to-[#050B1C] p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-7">
              <PicobazarMockup />
            </div>

            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-cyan">
                {picobazar.partnershipLabel}
              </span>

              <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {picobazar.name}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                {picobazar.shortDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {picobazar.technologies.map((tech) => (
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
                  href={`/projects/${picobazar.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#050B1C] transition-colors hover:bg-cyan"
                >
                  <span>View case study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <a
                  href={picobazar.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-cyan"
                >
                  <span>{picobazar.liveLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Secondary Real Projects */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {secondary.map((project, idx) => (
            <Reveal key={project.slug} delay={0.1 * (idx + 1)}>
              <div className="group flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#08142B]/70 p-6 transition-colors hover:border-white/20 sm:p-8">
                <div>
                  {project.visualType === "jamdani" ? (
                    <JamdaniMockup />
                  ) : (
                    <NaturalCureMockup />
                  )}

                  <div className="mt-7 flex items-center justify-between gap-4">
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink-dim">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.96rem]">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-cyan"
                  >
                    <span>Project overview</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-cyan"
                  >
                    <span>{project.liveLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
