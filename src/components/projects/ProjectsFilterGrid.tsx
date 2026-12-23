"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import {
  JamdaniMockup,
  NaturalCureMockup,
  PicobazarMockup,
} from "@/components/home/ProjectsSection";
import { cn } from "@/lib/utils";

const filters = ["All", "E-Commerce", "Digital Brand"] as const;

export function ProjectsFilterGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => p.filterGroup === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter projects">
        {filters.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-full border px-5 py-2 text-sm font-medium transition-all",
                active
                  ? "border-cyan/60 bg-cyan/12 text-white"
                  : "border-white/10 bg-white/[0.03] text-ink-muted hover:border-white/25 hover:text-white"
              )}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-10 space-y-10">
        {visible.map((project) => (
          <article
            key={project.slug}
            className="group grid items-center gap-10 rounded-[2rem] border border-white/[0.09] bg-[#08142B]/80 p-6 transition-colors hover:border-white/20 sm:p-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-6">
              {project.visualType === "picobazar" ? (
                <PicobazarMockup />
              ) : project.visualType === "jamdani" ? (
                <JamdaniMockup />
              ) : (
                <NaturalCureMockup />
              )}
            </div>

            <div className="lg:col-span-6">
              <span
                className="font-mono text-[0.68rem] uppercase tracking-[0.2em]"
                style={{ color: project.accent }}
              >
                {project.partnershipLabel}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                {project.name}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                {project.overview}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {project.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-xl border border-white/[0.07] bg-[#050B1C]/70 p-3"
                  >
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-ink-dim">
                      {h.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {h.value}
                    </p>
                  </div>
                ))}
              </div>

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
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#050B1C] transition-colors hover:bg-cyan"
                >
                  <span>Read case study</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-cyan"
                >
                  <span>{project.liveLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
