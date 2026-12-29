import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homepageTeamMembers } from "@/data/team";
import { TeamMember } from "@/components/team/TeamMember";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative w-full scroll-mt-20 overflow-x-clip border-t border-white/[0.06] bg-[#050B1C] py-12 md:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.12)_0%,transparent_70%)]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="10 · Team & Leadership"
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
              Founding leadership guiding Picova Tech across design, engineering,
              automation, and digital growth — backed by our core technical team.
            </p>
          </Reveal>
        </div>

        {/* Homepage shows strictly the 2 verified leadership members in compact horizontal cards */}
        <div className="mt-8 grid gap-6 lg:mt-9 lg:grid-cols-2">
          {homepageTeamMembers.map((member, idx) => (
            <Reveal key={member.id} delay={0.08 * idx}>
              <TeamMember member={member} variant="horizontal" />
            </Reveal>
          ))}
        </div>

        {/* Prominent CTA to view all 5 members on About Us */}
        <Reveal delay={0.18} className="mt-7 flex justify-center lg:mt-8">
          <Link
            href="/about#leadership"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-cyan/50 hover:bg-cyan/10 sm:text-base"
          >
            <span>Meet Our Full Team</span>
            <ArrowRight className="h-4 w-4 text-cyan transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
