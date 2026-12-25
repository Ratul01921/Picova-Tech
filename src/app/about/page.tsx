import type { Metadata } from "next";
import { TeamMember } from "@/components/team/TeamMember";
import Link from "next/link";
import { ArrowRight, Compass, Target } from "lucide-react";
import { PicovaMark } from "@/components/brand/PicovaMark";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { siteConfig } from "@/data/site";
import { teamMembers } from "@/data/team";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Picova Tech — established in 2026 in Bangladesh. Our story, mission, vision, values, process, and leadership guiding Picova Tech and Picobazar.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Picova Tech",
    description:
      "Our story, mission, vision, values, process, and leadership guiding Picova Tech and Picobazar.",
    url: "/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Picova Tech",
    description:
      "Our story, mission, vision, values, process, and leadership guiding Picova Tech and Picobazar.",
  },
};

const coreValues = [
  { num: "01", title: "Modern Technology", text: "Clean, well-structured tools selected for speed and long-term reliability." },
  { num: "02", title: "Fast & Scalable Solutions", text: "Responsive foundations that grow smoothly as your business expands." },
  { num: "03", title: "Business-Focused Approach", text: "Every screen, workflow, and campaign serves a practical outcome." },
  { num: "04", title: "Reliable Support", text: "Honest communication from initial discovery through post-launch care." },
  { num: "05", title: "Innovation That Drives Growth", text: "Blending creativity and engineering to make business simpler." },
];

const approachSteps = [
  { num: "01", title: "Understand the Idea", desc: "We learn about your goals, audience, and business context." },
  { num: "02", title: "Plan the Solution", desc: "We map out scope, structure, and the right technology approach." },
  { num: "03", title: "Design the Experience", desc: "We design interfaces that are simple, refined, and intuitive." },
  { num: "04", title: "Develop the Product", desc: "We build with clean, maintainable, responsive code." },
  { num: "05", title: "Test & Improve", desc: "We verify thoroughly across viewports before anything goes live." },
  { num: "06", title: "Launch & Support", desc: "We launch smoothly and support you as the product grows." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#050B1C] pb-20 pt-36 lg:pb-28 lg:pt-44">
        <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_25%,transparent_100%)]" />
        <div className="pointer-events-none absolute left-1/4 top-24 h-[360px] w-[360px] rounded-full bg-cyan/10 blur-[130px]" />

        <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
                About Picova Tech · Established {siteConfig.established}
              </p>
              <h1 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                Built for Ideas.{" "}
                <span className="text-brand-gradient">Designed for Growth.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-4">
              <p className="text-base leading-relaxed text-ink-muted">
                Picova Tech is a technology and digital solutions company
                founded in {siteConfig.established} in {siteConfig.location},
                focused on building practical digital products for businesses,
                startups, and individuals.
              </p>
            </Reveal>
          </div>

          {/* Story band */}
          <Reveal delay={0.14} className="mt-16">
            <div className="grid gap-10 rounded-[2.2rem] border border-white/[0.09] bg-[#08142B]/80 p-8 sm:p-12 lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-8 lg:col-span-5">
                <PicovaMark size={56} />
                <blockquote className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
                  &ldquo;Technology should make business simpler. That is the
                  idea behind Picova Tech.&rdquo;
                </blockquote>
              </div>

              <div className="space-y-5 text-base leading-relaxed text-ink-muted lg:col-span-7">
                <p className="text-lg text-ink-soft">
                  We turn ambitious ideas into clear, usable digital experiences
                  through technology, creativity, and practical business
                  thinking.
                </p>
                <p>
                  Our capabilities span web development, mobile app development,
                  custom software development, UI/UX design, AI &amp; automation,
                  and digital marketing — each shaped around what actually helps
                  a business move forward rather than unnecessary complexity.
                </p>
                <p>
                  From serving as the official technology partner of Picobazar
                  to crafting dedicated storefronts like Jamdani Artistry and
                  brand presences like Natural Cure BD, we focus on dependable
                  execution and direct communication.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-t border-white/[0.06] bg-[#08142B] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[2rem] border border-white/[0.09] bg-[#050B1C]/80 p-8 sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
                  <Target className="h-6 w-6" />
                </span>
                <h2 className="mt-6 font-display text-3xl font-bold text-white">
                  Our Mission
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  To make technology simple, accessible, and useful for
                  businesses of all sizes. We want to help businesses move
                  faster, work smarter, and build a stronger digital presence.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-[2rem] border border-white/[0.09] bg-[#050B1C]/80 p-8 sm:p-10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-violet/30 bg-violet/10 text-[#C4B5FD]">
                  <Compass className="h-6 w-6" />
                </span>
                <h2 className="mt-6 font-display text-3xl font-bold text-white">
                  Our Vision
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  To build innovative digital products and become a trusted
                  technology partner for businesses locally and globally.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Core Values */}
          <div className="mt-20">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
                Principles
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                Why Choose Picova Tech?
              </h2>
            </Reveal>

            <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {coreValues.map((v, i) => (
                <Reveal key={v.num} delay={i * 0.04}>
                  <div className="grid items-center gap-4 py-6 sm:grid-cols-12">
                    <span className="font-mono text-xs text-cyan sm:col-span-2">
                      {v.num}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-white sm:col-span-4">
                      {v.title}
                    </h3>
                    <p className="text-sm text-ink-muted sm:col-span-6">
                      {v.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Six-step approach */}
      <section className="border-t border-white/[0.06] bg-[#050B1C] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              How We Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              From First Conversation to Launch &amp; Beyond.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {approachSteps.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-white/[0.08] bg-[#08142B]/70 p-6">
                  <span className="font-mono text-xs text-cyan">{step.num}</span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section
        id="leadership"
        className="border-t border-white/[0.06] bg-[#08142B] py-20 lg:py-28"
      >
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              Leadership
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Meet Our Leadership Team.
            </h2>
            <p className="mt-4 max-w-2xl text-base text-ink-muted">
              The team guiding Picova Tech and Picobazar with a shared focus on
              technology, innovation, and meaningful digital experiences.
            </p>
          </Reveal>

          {/* First row: 3 cards (Md Alamin, Md Arif Hasan Awal, Rakib Hosain) */}
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {teamMembers.slice(0, 3).map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.06}>
                <TeamMember member={member} />
              </Reveal>
            ))}
          </div>
          {/* Second row: 2 centered cards (Shahriar Ratul, Towfik Islam) with exact same width */}
          {teamMembers.length > 3 ? (
            <div className="mt-7 grid gap-7 md:grid-cols-2 lg:mx-auto lg:w-[66%]">
              {teamMembers.slice(3).map((member, idx) => (
                <Reveal key={member.id} delay={idx * 0.08}>
                  <TeamMember member={member} />
                </Reveal>
              ))}
            </div>
          ) : null}

          <div className="mt-12">
            <Link
              href="/careers"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-white"
            >
              <span>Interested in joining our team? Explore Careers</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
