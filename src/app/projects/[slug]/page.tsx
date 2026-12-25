import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import {
  JamdaniMockup,
  NaturalCureMockup,
  PicobazarMockup,
} from "@/components/home/ProjectsSection";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.name} — Project Showcase`,
    description: project.shortDescription || project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} | Picova Tech`,
      description: project.shortDescription || project.description,
      url: `/projects/${project.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Picova Tech`,
      description: project.shortDescription || project.description,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIdx + 1) % projects.length];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.picovatech.com" },
      { "@type": "ListItem", position: 2, name: "Projects", item: "https://www.picovatech.com/projects" },
      {
        "@type": "ListItem",
        position: 3,
        name: project.name,
        item: `https://www.picovatech.com/projects/${project.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="relative overflow-hidden bg-[#050B1C] pb-16 pt-28 lg:pb-24 lg:pt-36">
        <div
          className="pointer-events-none absolute -right-28 top-24 h-[420px] w-[420px] rounded-full opacity-14 blur-[130px]"
          style={{ backgroundColor: project.accent }}
        />

        <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-cyan"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Projects</span>
          </Link>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <p
                className="font-mono text-xs uppercase tracking-[0.22em]"
                style={{ color: project.accent }}
              >
                {project.partnershipLabel}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.3rem)] font-bold leading-[1.03] tracking-[-0.035em] text-white">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {project.category}
              </p>
            </Reveal>

            {project.projectUrl ? (
              <Reveal delay={0.1} className="lg:col-span-4 lg:flex lg:justify-end">
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#050B1C] transition-colors hover:bg-cyan"
                >
                  <span>{project.liveLabel}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Reveal>
            ) : null}
          </div>

          <Reveal delay={0.14} className="mt-12">
            <div className="overflow-hidden rounded-[2rem] border border-white/[0.1] bg-[#08142B]/80 p-5 sm:p-9">
              {project.visualType === "picobazar" ? (
                <PicobazarMockup />
              ) : project.visualType === "jamdani" ? (
                <JamdaniMockup />
              ) : project.visualType === "natural-cure" ? (
                <NaturalCureMockup />
              ) : project.desktopPreview ? (
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050B1C]">
                  <Image
                    src={project.desktopPreview}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 85vw"
                    className="object-cover object-top"
                  />
                </div>
              ) : null}
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {project.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl border border-white/[0.08] bg-[#08142B]/70 p-5"
              >
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-dim">
                  {h.label}
                </p>
                <p className="mt-2 font-display text-lg font-bold text-white">
                  {h.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-[#08142B] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="space-y-10 lg:col-span-7">
              <div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Project Overview
                </h2>
                <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-ink-muted">
                  {project.overview}
                </p>
                {project.attribution === "team_portfolio" ? (
                  <p className="mt-5 rounded-xl border border-white/[0.08] bg-[#050B1C]/70 p-4 text-xs leading-relaxed text-ink-dim">
                    Attribution note: This project comes from Shahriar Ratul&apos;s
                    professional engineering portfolio and is presented here as
                    representative team experience.
                  </p>
                ) : null}
              </div>

              {project.challenge && project.solution ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/[0.08] bg-[#050B1C]/75 p-6">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-orange">
                      The Challenge
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {project.challenge}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-[#050B1C]/75 p-6">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-cyan">
                      What We Built
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {project.solution}
                    </p>
                  </div>
                </div>
              ) : null}
            </Reveal>

            <Reveal delay={0.1} className="space-y-8 lg:col-span-5">
              <div className="rounded-[2rem] border border-white/[0.09] bg-[#050B1C]/80 p-7 sm:p-8">
                {project.features.length > 0 ? (
                  <>
                    <h2 className="font-display text-xl font-bold text-white">
                      Key Features
                    </h2>
                    <ul className="mt-5 space-y-3">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-sm text-ink-soft"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: project.accent }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <h2 className="font-display text-xl font-bold text-white">
                    Technologies &amp; Scope
                  </h2>
                )}

                <div className={project.features.length > 0 ? "mt-8 border-t border-white/[0.08] pt-6" : "mt-5"}>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-dim">
                    Verified Stack
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-ink-soft"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 flex items-center justify-between border-t border-white/[0.08] pt-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-dim">
              Next Project
            </span>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group inline-flex items-center gap-2 font-display text-xl font-bold text-white transition-colors hover:text-cyan"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
