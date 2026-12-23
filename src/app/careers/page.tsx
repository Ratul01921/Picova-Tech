import type { Metadata } from "next";
import { ArrowUpRight, FolderOpen, Mail } from "lucide-react";
import { careerTracks } from "@/data/faq";
import { siteConfig } from "@/data/site";
import { buildMailtoUrl } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career tracks and internships at Picova Tech. We don't have active openings right now, but we welcome talented developers, designers, and marketers to send their CV.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers | Picova Tech",
    description:
      "Explore career tracks and internships at Picova Tech. Send your CV to be considered for future openings.",
    url: "/careers",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers | Picova Tech",
    description:
      "Explore career tracks and internships at Picova Tech. Send your CV to be considered for future openings.",
  },
};

const steps = [
  { num: "01", text: "Email your CV with the team name in the subject line." },
  { num: "02", text: "We keep it on file and review it whenever a role opens." },
  { num: "03", text: "If your skills match an upcoming opening, we reach out to talk." },
];

export default function CareersPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#050B1C] pb-20 pt-36 lg:pb-28 lg:pt-44">
        <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_20%,#000_25%,transparent_100%)]" />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              Careers at {siteConfig.name}
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.3rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
              Join a Team Building{" "}
              <span className="text-brand-gradient">What Comes Next.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              We&apos;re building the future of digital products and welcome
              thoughtful people who want to build, learn, and grow with us.
            </p>
          </Reveal>

          {/* Honest current openings status */}
          <Reveal delay={0.12} className="mt-14">
            <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-white/[0.1] bg-[#08142B]/85 p-8 sm:flex-row sm:items-center sm:p-10">
              <div className="flex items-start gap-5">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
                  <FolderOpen className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-cyan">
                    Current Vacancies
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-white">
                    No active openings right now
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
                    We don&apos;t list fake roles — there are no active vacancies
                    today. As Picova Tech grows, we keep great CVs on file and
                    reach out when a matching role opens.
                  </p>
                </div>
              </div>

              <a
                href={buildMailtoUrl("Application - Picova Tech")}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#050B1C] transition-colors hover:bg-cyan"
              >
                <Mail className="h-4 w-4" />
                <span>Send Your CV</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Teams we hire for */}
      <section className="border-t border-white/[0.06] bg-[#08142B] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              Where You Could Fit In
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Teams We Hire For As We Grow.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {careerTracks.map((track, idx) => (
              <Reveal key={track.title} delay={idx * 0.05}>
                <div className="group flex h-full flex-col justify-between rounded-[1.75rem] border border-white/[0.08] bg-[#050B1C]/75 p-7 transition-colors hover:border-white/22">
                  <div>
                    <span
                      className="inline-block h-1 w-10 rounded-full"
                      style={{ backgroundColor: track.accent }}
                    />
                    <h3 className="mt-5 font-display text-xl font-bold text-white">
                      {track.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {track.description}
                    </p>
                  </div>

                  <a
                    href={buildMailtoUrl(track.subject)}
                    className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-cyan"
                  >
                    <span>Email CV for this team</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          {/* How applying works */}
          <div className="mt-16 rounded-[2rem] border border-white/[0.08] bg-[#050B1C]/65 p-8 sm:p-10">
            <h2 className="font-display text-2xl font-bold text-white">
              How Applying Works
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.num} className="flex gap-4">
                  <span className="font-mono text-xs text-cyan pt-1">
                    {s.num}
                  </span>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
