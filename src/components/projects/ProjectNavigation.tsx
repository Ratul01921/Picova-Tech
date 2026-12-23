"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { motion } from "framer-motion";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectNavigationProps {
  projects: ProjectItem[];
  activeIndex: number;
  onSelect: (idx: number) => void;
  onPrev: () => void;
  onNext: () => void;
  paused: boolean;
  onTogglePause: () => void;
  progressKey: number;
  intervalMs: number;
  reducedMotion: boolean;
}

export function ProjectNavigation({
  projects,
  activeIndex,
  onSelect,
  onPrev,
  onNext,
  paused,
  onTogglePause,
  progressKey,
  intervalMs,
  reducedMotion,
}: ProjectNavigationProps) {
  return (
    <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
      {/* Pagination Dots + Animated Progress */}
      <div className="flex flex-wrap items-center gap-3">
        {projects.map((proj, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => onSelect(idx)}
              aria-label={`Show project ${proj.title}`}
              aria-current={active ? "true" : undefined}
              className="group flex flex-col items-start gap-1.5 py-1"
            >
              <span
                className={cn(
                  "font-mono text-[0.68rem] uppercase tracking-[0.16em] transition-colors",
                  active ? "text-white" : "text-ink-dim group-hover:text-ink-soft"
                )}
              >
                0{idx + 1} · {proj.title}
              </span>
              <span className="relative h-[2px] w-20 overflow-hidden rounded-full bg-white/12 sm:w-28">
                {active ? (
                  <motion.span
                    key={`${progressKey}-${paused}`}
                    initial={{ scaleX: reducedMotion ? 1 : 0 }}
                    animate={{ scaleX: paused ? 0.35 : 1 }}
                    transition={
                      paused || reducedMotion
                        ? { duration: 0.2 }
                        : { duration: intervalMs / 1000, ease: "linear" }
                    }
                    style={{
                      transformOrigin: "left center",
                      backgroundColor: proj.accent,
                    }}
                    className="absolute inset-0"
                  />
                ) : null}
              </span>
            </button>
          );
        })}
      </div>

      {/* Previous / Next / Pause Controls */}
      <div className="flex items-center gap-2.5">
        {!reducedMotion ? (
          <button
            type="button"
            onClick={onTogglePause}
            aria-label={paused ? "Resume project slideshow" : "Pause project slideshow"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-ink-muted transition-colors hover:border-cyan/40 hover:text-white"
          >
            {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        ) : null}

        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous project"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-cyan/50 hover:bg-cyan/10"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next project"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-cyan/50 hover:bg-cyan/10"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
