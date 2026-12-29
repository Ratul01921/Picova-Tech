import Image from "next/image";
import { ExternalLink, Globe } from "lucide-react";
import type { TeamMember as TeamMemberData } from "@/data/team";
import { cn } from "@/lib/utils";

export function TeamMember({ member }: { member: TeamMemberData }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#08142B]/84 transition-colors duration-300 hover:border-white/24">
      {/* Compact portrait framing with faces clearly visible and unified studio toning */}
      <div className="relative h-[240px] w-full overflow-hidden sm:h-[260px] lg:h-[290px]">
        <Image
          src={member.image}
          alt={member.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={cn(
            "object-cover brightness-[0.86] contrast-[1.06] saturate-[0.82] transition-all duration-700 group-hover:scale-[1.04] group-hover:brightness-95 group-hover:saturate-100",
            member.objectPosition || "object-top"
          )}
        />
        <div className="absolute -inset-px bg-[#050B1C]/26 mix-blend-multiply" />
        <div className="absolute -inset-x-px -bottom-px top-0 bg-gradient-to-t from-[#08142B] via-[#08142B]/15 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <span
            className="font-mono text-[0.64rem] uppercase tracking-[0.18em]"
            style={{ color: member.accent }}
          >
            {member.role}
          </span>
          <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
            {member.name}
          </h3>
          <p className="mt-0.5 text-xs font-medium text-ink-dim">
            {member.affiliations}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
            {member.bio}
          </p>
        </div>

        {(member.linkedin || member.facebook || member.portfolio) ? (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-3.5">
            {member.linkedin ? (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-cyan/40 hover:text-white"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
            {member.portfolio ? (
              <a
                href={member.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-cyan/40 hover:text-white"
              >
                <Globe className="h-3 w-3" />
                <span>Portfolio</span>
              </a>
            ) : null}
            {member.facebook ? (
              <a
                href={member.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-cyan/40 hover:text-white"
              >
                <span>Facebook</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
