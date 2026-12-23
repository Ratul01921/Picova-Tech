import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectsFilterGrid } from "@/components/projects/ProjectsFilterGrid";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore genuine client and in-house projects built by Picova Tech: Picobazar, Jamdani Artistry, and Natural Cure BD.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Picova Tech",
    description:
      "Explore genuine client and in-house projects built by Picova Tech: Picobazar, Jamdani Artistry, and Natural Cure BD.",
    url: "/projects",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Picova Tech",
    description:
      "Explore genuine client and in-house projects built by Picova Tech: Picobazar, Jamdani Artistry, and Natural Cure BD.",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#050B1C] pb-24 pt-36 lg:pb-32 lg:pt-44">
        <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_20%,#000_25%,transparent_100%)]" />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              Portfolio · Selected Work
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.3rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
              Real Products Built for{" "}
              <span className="text-brand-gradient">Everyday Impact.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Explore our in-house marketplace partnership and client digital
              projects — documented honestly with no fabricated metrics or
              invented case-study figures.
            </p>
          </Reveal>

          <div className="mt-14">
            <ProjectsFilterGrid />
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
