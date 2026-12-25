"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Layers, Search } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { cn, optimizeImageUrl } from "@/lib/utils";

function ArchiveCardVisual({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);
  const src = optimizeImageUrl(project.desktopPreview, 720);

  if (src && !imgError) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050B1C]">
        <Image
          src={src}
          alt={`${project.title} — ${project.category}`}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B1C]/75 via-transparent to-transparent" />
        <span
          className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-[#050B1C]/82 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] backdrop-blur-md"
          style={{ color: project.accent }}
        >
          {project.attribution === "picova_tech" ? "Picova Tech" : "Team Portfolio"}
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#062426] via-[#07182B] to-[#050B1C] p-6 text-center">
      <Layers className="h-9 w-9 text-teal/70" />
      <p className="mt-3 font-display text-lg font-bold text-white">{project.title}</p>
      <span className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-teal">
        {project.category}
      </span>
    </div>
  );
}

const INITIAL_VISIBLE = 12;

export function ProjectsFilterGrid() {
  const [filter, setFilter] = useState<string>("All Projects");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  // Only show filters that actually have matching projects
  const availableFilters = useMemo(() => {
    const groups = new Set<string>();
    for (const p of projects) groups.add(p.filterGroup);
    return ["All Projects", ...Array.from(groups)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat = filter === "All Projects" || p.filterGroup === filter;
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  }, [filter, query]);

  const shown = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > shown.length;

  return (
    <div>
      {/* Controls: filter pills + search */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {availableFilters.map((item) => {
            const active = filter === item;
            const count =
              item === "All Projects"
                ? projects.length
                : projects.filter((p) => p.filterGroup === item).length;

            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(item);
                  setVisibleCount(INITIAL_VISIBLE);
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm",
                  active
                    ? "border-cyan/60 bg-cyan/14 text-white"
                    : "border-white/10 bg-white/[0.03] text-ink-muted hover:border-white/25 hover:text-white"
                )}
              >
                <span>{item}</span>
                <span className="font-mono text-[0.65rem] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-dim" />
          <input
            id="projects-search"
            name="search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(INITIAL_VISIBLE);
            }}
            placeholder="Search projects or stack..."
            aria-label="Search projects"
            className="w-full rounded-full border border-white/12 bg-[#08142B]/85 py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-ink-dim focus:border-cyan focus:outline-none"
          />
        </div>
      </div>

      {/* Results grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((project) => (
          <article
            key={project.id}
            className="group flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[#08142B]/82 p-5 transition-colors hover:border-white/22"
          >
            <div>
              <ArchiveCardVisual project={project} />

              <p className="mt-5 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-ink-dim">
                {project.category}
              </p>

              <h2 className="mt-2 font-display text-xl font-bold text-white transition-colors group-hover:text-cyan sm:text-2xl">
                {project.title}
              </h2>

              <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                {project.shortDescription || project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[0.7rem] text-ink-soft"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
              <Link
                href={project.caseStudyUrl}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-cyan"
              >
                <span>Case Study</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              {project.projectUrl ? (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-cyan"
                >
                  <span>{project.liveLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-white/10 bg-[#08142B]/70 p-10 text-center">
          <p className="text-base text-ink-muted">
            No projects matched &ldquo;{query}&rdquo;. Try clearing your search.
          </p>
        </div>
      ) : null}

      {hasMore ? (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 12)}
            className="rounded-full border border-white/15 bg-white/[0.04] px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-cyan/50 hover:bg-cyan/10"
          >
            Load More Projects ({filtered.length - shown.length} remaining)
          </button>
        </div>
      ) : null}
    </div>
  );
}
