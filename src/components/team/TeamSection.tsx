import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { teamMembers } from "@/data/team";
import { TeamMember } from "@/components/team/TeamMember";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function TeamSection() {
  // Automatically adapts layout as future team members are added to src/data/team.ts
  const gridCols =
    teamMembers.length === 3 || teamMembers.length >= 5
      ? "md:grid-cols-2 xl:grid-cols-3"
      : "md:grid-cols-2";

  return (
    <section
      id="team"
      className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#050B1C] py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-violet/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="09 · Leadership"
              title={
                <>
                  The People Behind{" "}
                  <span className="text-ink-muted">Our Vision.</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
              Guiding Picova Tech and Picobazar with a shared commitment to
              practical technology, innovation, and trustworthy digital craft.
            </p>
          </Reveal>
        </div>

        <div className={cn("mt-14 grid gap-8", gridCols)}>
          {teamMembers.map((member, idx) => (
            <Reveal key={member.name} delay={0.08 * idx}>
              <TeamMember member={member} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.18} className="mt-10 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-7">
          <Link
            href="/about#leadership"
            className="group inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-cyan"
          >
            <span>More about our story &amp; leadership</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/careers"
            className="hidden text-xs font-mono uppercase tracking-[0.18em] text-ink-dim transition-colors hover:text-cyan sm:inline"
          >
            Careers at Picova Tech →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
