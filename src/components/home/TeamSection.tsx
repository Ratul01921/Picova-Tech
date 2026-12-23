import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { teamMembers } from "@/data/team";
import { Reveal } from "@/components/motion/Reveal";

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050B1C] py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-violet/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              09 · Leadership
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              The People Behind{" "}
              <span className="text-ink-muted">Our Vision.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
              Guiding Picova Tech and Picobazar with a shared commitment to
              practical technology, innovation, and trustworthy digital craft.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {teamMembers.map((member, idx) => (
            <Reveal key={member.name} delay={0.1 * idx}>
              <article className="group grid h-full overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#08142B]/80 transition-colors hover:border-white/22 sm:grid-cols-12">
                <div className="relative aspect-[4/5] w-full overflow-hidden sm:col-span-5 sm:aspect-auto sm:min-h-[340px]">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 28vw"
                    className="object-cover object-top brightness-[0.9] contrast-[1.06] saturate-[0.82] transition-all duration-700 group-hover:scale-[1.03] group-hover:saturate-100"
                  />
                  {/* Tasteful midnight navy studio vignette blending outdoor backgrounds cleanly */}
                  <div className="absolute inset-0 bg-[#050B1C]/22 mix-blend-multiply" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08142B] via-transparent to-[#050B1C]/35 sm:bg-gradient-to-r sm:from-[#050B1C]/25 sm:via-transparent sm:to-[#08142B]" />
                </div>

                <div className="flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                  <div>
                    <span
                      className="font-mono text-[0.68rem] uppercase tracking-[0.2em]"
                      style={{ color: member.accent }}
                    >
                      {member.role}
                    </span>

                    <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-[1.75rem]">
                      {member.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-ink-dim">
                      {member.affiliations}
                    </p>

                    <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-ink-soft transition-colors hover:border-cyan/40 hover:text-white"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={member.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-ink-soft transition-colors hover:border-cyan/40 hover:text-white"
                    >
                      <span>Facebook</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 flex justify-center sm:justify-start">
          <Link
            href="/about#leadership"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-cyan"
          >
            <span>More about our team & company story</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
