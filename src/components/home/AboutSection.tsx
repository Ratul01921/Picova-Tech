import Link from "next/link";
import { ArrowRight, Compass, Target } from "lucide-react";
import { PicovaMark } from "@/components/brand/PicovaMark";
import { Reveal } from "@/components/motion/Reveal";
import { siteConfig } from "@/data/site";

const values = [
  {
    index: "01",
    title: "Modern Technology",
    detail: "Clean, maintainable foundations built for real-world reliability.",
  },
  {
    index: "02",
    title: "Business-Focused",
    detail: "Every interface and workflow traces back to clear operational value.",
  },
  {
    index: "03",
    title: "Scalable Solutions",
    detail: "Structured systems that grow cleanly alongside your audience.",
  },
  {
    index: "04",
    title: "Reliable Support",
    detail: "Transparent communication from first discovery through post-launch.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050B1C] py-12 md:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-[#8B5CF6]/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial lead & artwork */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
                03 · About Picova Tech
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                Technology With Purpose.{" "}
                <span className="text-ink-muted">Innovation With Impact.</span>
              </h2>
            </Reveal>

            {/* Architectural geometric studio composition */}
            <Reveal delay={0.14} className="mt-6 lg:mt-7">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#08142B] p-6 sm:p-7">
                <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-40" />
                <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-cyan/15 blur-[60px]" />
                <div className="pointer-events-none absolute -bottom-14 -left-10 h-44 w-44 rounded-full bg-violet/20 blur-[65px]" />

                <div className="relative flex flex-col justify-between gap-10">
                  <div className="flex items-center justify-between">
                    <PicovaMark size={52} />
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-ink-dim">
                      Est. {siteConfig.established}
                    </span>
                  </div>

                  <blockquote className="font-display text-2xl font-medium leading-snug tracking-tight text-white sm:text-[1.65rem]">
                    &ldquo;Technology should make business simpler. That is the
                    idea behind Picova Tech.&rdquo;
                  </blockquote>

                  <div className="flex items-center justify-between border-t border-white/[0.08] pt-5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-ink-muted">
                    <span>{siteConfig.location}</span>
                    <span className="text-cyan">Digital Solutions</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Story, Mission, Vision, Values */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="text-lg leading-relaxed text-ink-soft sm:text-xl">
                Established in {siteConfig.established}, Picova Tech is a
                technology and digital solutions company focused on helping
                startups, businesses, and individuals build a stronger digital
                presence.
              </p>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                We combine technology, creativity, and business thinking to
                deliver solutions that are useful, scalable, and easy to use —
                from custom web platforms and e-commerce stores like Picobazar
                to mobile apps, UI/UX systems, AI automation, and digital brand
                presence.
              </p>
            </Reveal>

            {/* Mission & Vision asymmetric duo */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-7">
              <Reveal delay={0.14}>
                <div className="h-full rounded-2xl border border-white/[0.09] bg-[#08142B]/70 p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan/25 bg-cyan/10 text-cyan">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    Our Mission
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    To make technology simple, accessible, and useful for
                    businesses of all sizes — helping teams move faster, work
                    smarter, and build a stronger digital presence.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="h-full rounded-2xl border border-white/[0.09] bg-[#08142B]/70 p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet/30 bg-violet/10 text-[#C4B5FD]">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    Our Vision
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    To build innovative digital products and become a trusted
                    technology partner for businesses locally and globally.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Core values hairline ledger */}
            <Reveal delay={0.22} className="mt-6 lg:mt-7">
              <div className="grid gap-x-8 gap-y-4 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                {values.map((val) => (
                  <div key={val.index} className="flex gap-4">
                    <span className="font-mono text-xs text-cyan pt-1">
                      {val.index}
                    </span>
                    <div>
                      <h4 className="font-display text-base font-semibold text-white">
                        {val.title}
                      </h4>
                      <p className="mt-1 text-sm text-ink-muted">
                        {val.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-cyan lg:mt-7"
              >
                <span>Read our full story & meet leadership</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
