import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { TeamMember as TeamMemberData } from "@/data/team";

export function TeamMember({ member }: { member: TeamMemberData }) {
  return (
    <article className="group grid h-full overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#08142B]/82 transition-colors duration-300 hover:border-white/22 sm:grid-cols-12">
      {/* Consistent 4:5 portrait ratio with subtle dark studio toning */}
      <div className="relative aspect-[4/5] w-full overflow-hidden sm:col-span-5">
        <Image
          src={member.image}
          alt={member.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 35vw, 24vw"
          className="object-cover object-top brightness-[0.82] contrast-[1.08] saturate-[0.76] transition-all duration-700 group-hover:scale-[1.04] group-hover:brightness-95 group-hover:saturate-100"
        />
        <div className="absolute inset-0 bg-[#050B1C]/32 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08142B] via-[#050B1C]/15 to-[#050B1C]/50 sm:bg-gradient-to-r sm:from-[#050B1C]/30 sm:via-transparent sm:to-[#08142B]" />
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

        <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-5">
          {member.linkedin ? (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-ink-soft transition-colors hover:border-cyan/40 hover:text-white"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : null}
          {member.facebook ? (
            <a
              href={member.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-ink-soft transition-colors hover:border-cyan/40 hover:text-white"
            >
              <span>Facebook</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
