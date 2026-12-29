"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, Layers } from "lucide-react";
import { featuredProjects, type ProjectItem } from "@/data/projects";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { optimizeImageUrl } from "@/lib/utils";

function StackedProjectVisual({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);
  const src = optimizeImageUrl(project.desktopPreview, 1100);

  if (src && !imgError) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#060E21]">
        <Image
          src={src}
          alt={`${project.title} — ${project.category}`}
          fill
          loading="lazy"
          sizes="(max-width: 1024px) 100vw, 56vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B1C]/55 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#050B1C] p-8 text-center">
      <Layers className="h-10 w-10 text-cyan/60" />
      <p className="mt-4 font-display text-xl font-bold text-white">{project.title}</p>
      <p className="mt-1 text-xs text-ink-dim">{project.category}</p>
    </div>
  );
}

interface StackCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  reducedMotion: boolean;
}

function StickyStackCard({ project, index, total, reducedMotion }: StackCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.35, 0.78, 1], [0.95, 1, 1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0.75, 1], [1, 0.72]);

  // Progressive sticky top offset so cards stack visibly on desktop
  const stickyTopPx = 96 + Math.min(index, 5) * 18;

  return (
    <div
      ref={cardRef}
      style={{ top: `${stickyTopPx}px` }}
      className="lg:sticky lg:mb-10"
    >
      <motion.article
        style={reducedMotion ? undefined : { scale, opacity }}
        className="group overflow-hidden rounded-[2rem] border border-white/[0.11] bg-gradient-to-br from-[#0E1E3C] via-[#08142B] to-[#050B1C] p-5 shadow-[0_-18px_60px_rgba(3,7,18,0.65)] sm:p-8 lg:p-10"
      >
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Primary Screenshot Focus */}
          <div className="min-w-0 lg:col-span-7">
            <StackedProjectVisual project={project} />
          </div>

          {/* Editorial Narrative */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <span
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em]"
                style={{ color: project.accent }}
              >
                {project.attribution === "picova_tech"
                  ? "Picova Tech Project"
                  : "Team Portfolio"}
              </span>
              <span className="font-mono text-xs text-ink-dim">
                0{index + 1} / 0{total}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {project.title}
            </h3>

            <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink-dim">
              {project.category}
            </p>

            <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-ink-muted sm:text-[0.96rem]">
              {project.shortDescription || project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-ink-soft"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/[0.07] pt-5">
              <Link
                href={project.caseStudyUrl}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#050B1C] transition-colors hover:bg-cyan"
              >
                <span>View Case Study</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              {project.projectUrl ? (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-cyan"
                >
                  <span>Visit Website</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function FeaturedProjects() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#050B1C] py-12 md:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute left-1/4 top-20 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(22,217,232,0.08)_0%,transparent_70%)]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="06 · Featured Work"
              title={
                <>
                  Selected Work.{" "}
                  <span className="text-ink-muted">Real Digital Experiences.</span>
                </>
              }
              description="Five highlighted builds spanning eCommerce, custom web platforms, and full-stack software — scroll to step through the stack."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <span className="inline-flex whitespace-nowrap rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 font-mono text-xs text-ink-soft">
              {featuredProjects.length} Featured · 26 Total Published
            </span>
          </Reveal>
        </div>

        {/* Scroll-driven Sticky Stacked Portfolio */}
        <div className="mt-8 space-y-5 lg:mt-9 lg:space-y-0">
          {featuredProjects.map((project, idx) => (
            <StickyStackCard
              key={project.id}
              project={project}
              index={idx}
              total={featuredProjects.length}
              reducedMotion={Boolean(prefersReduced)}
            />
          ))}
        </div>

        {/* Prominent View All Projects CTA */}
        <div className="mt-9 flex flex-col items-center justify-center gap-4 text-center sm:mt-10">
          <p className="text-sm text-ink-muted">
            Explore all 26 published builds across Shopify, WordPress, Full-Stack &amp; Frontend.
          </p>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-8 py-4 text-sm font-semibold text-white shadow-[0_14px_38px_rgba(37,99,235,0.3)] transition-all hover:brightness-110 sm:text-base"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
