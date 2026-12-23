"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { ProjectSlide } from "@/components/projects/ProjectSlide";
import { ProjectNavigation } from "@/components/projects/ProjectNavigation";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const AUTO_ADVANCE_MS = 7500;

export function FeaturedProjects() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [manuallyPaused, setManuallyPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [progressKey, setProgressKey] = useState(0);

  const total = featuredProjects.length;
  const isPaused = hovered || manuallyPaused || !inView || Boolean(prefersReduced);

  const goTo = useCallback(
    (nextIdx: number) => {
      const wrapped = ((nextIdx % total) + total) % total;
      setDirection(nextIdx >= activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
      setProgressKey((k) => k + 1);
    },
    [activeIndex, total]
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
    setProgressKey((k) => k + 1);
  }, [total]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
    setProgressKey((k) => k + 1);
  }, [total]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(handleNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, handleNext, total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 60 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const activeProject = featuredProjects[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#050B1C] py-24 lg:py-32"
    >
      <div
        className="pointer-events-none absolute left-1/4 top-1/3 h-[420px] w-[420px] rounded-full opacity-10 blur-[140px] transition-colors duration-700"
        style={{ backgroundColor: activeProject.accent }}
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="05 · Featured Work"
              title={
                <>
                  Selected Work.{" "}
                  <span className="text-ink-muted">Real Digital Experiences.</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-ink-soft transition-all hover:border-cyan/45 hover:text-white"
            >
              <span>View all projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Scalable Cinematic Carousel Stage */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects showcase"
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          className="mt-14 rounded-[2.25rem] border border-white/[0.09] bg-gradient-to-br from-[#0D1B35]/78 via-[#08142B]/85 to-[#050B1C] p-6 outline-none focus-visible:ring-2 focus-visible:ring-cyan sm:p-10 lg:p-12"
        >
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={handleDragEnd}
            className="cursor-grab active:cursor-grabbing"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <ProjectSlide
                key={activeProject.id}
                project={activeProject}
                index={activeIndex}
                total={total}
                direction={direction}
              />
            </AnimatePresence>
          </motion.div>

          <ProjectNavigation
            projects={featuredProjects}
            activeIndex={activeIndex}
            onSelect={goTo}
            onPrev={handlePrev}
            onNext={handleNext}
            paused={isPaused}
            onTogglePause={() => setManuallyPaused((p) => !p)}
            progressKey={progressKey}
            intervalMs={AUTO_ADVANCE_MS}
            reducedMotion={Boolean(prefersReduced)}
          />
        </div>
      </div>
    </section>
  );
}
