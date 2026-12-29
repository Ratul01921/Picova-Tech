import Image from "next/image";
import { ExternalLink, Globe } from "lucide-react";
import type { TeamMember as TeamMemberData } from "@/data/team";
import { cn } from "@/lib/utils";

export function TeamMember({
  member,
  variant = "vertical",
}: {
  member: TeamMemberData;
  variant?: "vertical" | "horizontal";
}) {
  const isHorizontal = variant === "horizontal";

  return (
    <article
      className={cn(
        "group flex h-full overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[#08142B]/88 transition-colors duration-300 hover:border-white/24",
        isHorizontal ? "flex-col sm:flex-row" : "flex-col"
      )}
    >
      {/* Natural portrait aspect framing so head, face & shoulders are never cropped */}
      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-[#0D1B35]",
          isHorizontal
            ? "aspect-[4/5] w-full sm:aspect-auto sm:min-h-[290px] sm:w-[205px] lg:w-[225px]"
            : "aspect-[4/5] w-full"
        )}
      >
        <Image
          src={member.image}
          alt={member.imageAlt}
          fill
          sizes={
            isHorizontal
              ? "(max-width: 640px) 100vw, 240px"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          }
          className={cn(
            "object-cover brightness-[0.98] contrast-[1.03] transition-transform duration-700 group-hover:scale-[1.03]",
            member.objectPosition || "object-top"
          )}
        />
        {/* Subtle bottom edge blend only — keeps faces & clothing bright and clear */}
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08142B]/75 via-[#08142B]/15 to-transparent",
            isHorizontal ? "h-16 sm:h-14" : "h-20"
          )}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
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
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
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
