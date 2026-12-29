import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { ServiceFeature } from "@/components/capabilities/ServiceFeature";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function CapabilitiesSection() {
  const [web, mobile, software, uiux, ai, marketing] = services;

  return (
    <section
      id="services"
      className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#08142B] py-12 md:py-16 lg:py-20"
    >
      <div className="pointer-events-none absolute left-1/2 top-16 h-[340px] w-[760px] -translate-x-1/2 rounded-full bg-[#2563EB]/9 blur-[140px]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="04 · Capabilities"
              title={
                <>
                  Six Capabilities.{" "}
                  <span className="text-brand-gradient">One Connected Agency.</span>
                </>
              }
              description="Web & eCommerce, mobile apps, custom software, UI/UX design, AI & automation, and digital marketing — crafted with equal rigor."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-ink-soft transition-all hover:border-cyan/45 hover:text-white"
            >
              <span>All Capabilities</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        {/* Asymmetric editorial bento — zero repetitive card sizes */}
        <div className="mt-8 grid gap-5 lg:mt-9 lg:grid-cols-12 lg:gap-6">
          {/* Featured large flagship service */}
          <Reveal className="lg:col-span-7">
            <ServiceFeature service={web} isFeatured />
          </Reveal>

          {/* Tall right mobile companion */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <ServiceFeature service={mobile} />
          </Reveal>

          {/* Mid row: Software (5) + UI/UX (7) */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <ServiceFeature service={software} />
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-7">
            <ServiceFeature service={uiux} />
          </Reveal>

          {/* Bottom asymmetric split: AI (6) + Marketing (6) */}
          <Reveal delay={0.16} className="lg:col-span-6">
            <ServiceFeature service={ai} />
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-6">
            <ServiceFeature service={marketing} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
