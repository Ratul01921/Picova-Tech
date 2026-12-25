import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Layers,
  Palette,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { services, type ServiceItem } from "@/data/services";
import { TechnologyMarquee } from "@/components/technology/TechnologyMarquee";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Picova Tech services: Web Development, Mobile App Development, Custom Software Development, UI/UX Design, AI & Automation, and Digital Marketing.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Picova Tech",
    description:
      "Web Development, Mobile Apps, Custom Software, UI/UX Design, AI & Automation, and Digital Marketing.",
    url: "/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | Picova Tech",
    description:
      "Web Development, Mobile Apps, Custom Software, UI/UX Design, AI & Automation, and Digital Marketing.",
  },
};

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  const cls = "h-6 w-6";
  switch (name) {
    case "code":
      return <Code2 className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    default:
      return <TrendingUp className={cls} />;
  }
}

const collaborationModes = [
  {
    title: "Fixed-Scope Project",
    desc: "Ideal for defined websites, storefronts, redesigns, or MVPs with a clear plan and quote before work begins.",
    accent: "#16D9E8",
  },
  {
    title: "Phased Product Build",
    desc: "Launch the highest-value core workflow first, gather real user feedback, and iterate in clean stages.",
    accent: "#8B5CF6",
  },
  {
    title: "Ongoing Support & Care",
    desc: "Continued updates, content/social alignment, refinements, and performance care after your launch.",
    accent: "#FF8738",
  },
];

const webSubServices = [
  {
    title: "Shopify Development",
    detail:
      "Complete store setup, Online Store 2.0 themes, custom Liquid sections, metafields, AJAX carts, app integrations, and large-scale CSV product migration.",
    accent: "#95BF47",
  },
  {
    title: "WordPress & WooCommerce",
    detail:
      "Business websites, WooCommerce online stores, Elementor & Gutenberg builds, custom themes and plugins, and smooth day-to-day content editing.",
    accent: "#38BDF8",
  },
  {
    title: "Custom Web Development",
    detail:
      "Tailored web applications built with React, Next.js, TypeScript, MERN stack, PHP/Laravel, Python/Django, REST APIs, and custom databases.",
    accent: "#16D9E8",
  },
  {
    title: "Redesign, Migration & Care",
    detail:
      "Platform migrations, UX refreshes, Core Web Vitals optimization, mobile responsiveness fixes, and reliable ongoing maintenance.",
    accent: "#8B5CF6",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#050B1C] pb-16 pt-36 lg:pb-24 lg:pt-44">
        <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_25%,#000_25%,transparent_100%)]" />
        <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              Services &amp; Capabilities
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.3rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
              Shopify, WordPress, Custom Web &amp;{" "}
              <span className="text-brand-gradient">Digital Systems Built to Scale.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Six connected disciplines designed around practical business
              outcomes — from high-performing eCommerce storefronts to custom
              full-stack software and performance marketing.
            </p>
          </Reveal>

          {/* Flagship Web & eCommerce Breakdown */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {webSubServices.map((sub, i) => (
              <Reveal key={sub.title} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-white/[0.09] bg-[#08142B]/80 p-6">
                  <span
                    className="inline-block h-1 w-9 rounded-full"
                    style={{ backgroundColor: sub.accent }}
                  />
                  <h2 className="mt-4 font-display text-xl font-bold text-white">
                    {sub.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {sub.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {services.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.04}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group grid items-start gap-6 py-10 transition-colors hover:bg-white/[0.015] lg:grid-cols-12 lg:items-center lg:px-4"
                >
                  <div className="flex items-center gap-4 lg:col-span-5">
                    <span className="font-mono text-xs text-ink-dim">
                      {service.index}
                    </span>
                    <span
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#08142B]"
                      style={{ color: service.accent }}
                    >
                      <ServiceIcon name={service.iconName} />
                    </span>
                    <h2 className="font-display text-2xl font-bold text-white transition-colors group-hover:text-cyan sm:text-3xl">
                      {service.title}
                    </h2>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                      {service.summary}
                    </p>
                  </div>

                  <div className="flex lg:col-span-2 lg:justify-end">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-ink-soft transition-all group-hover:border-cyan/50 group-hover:text-white">
                      <span>Details</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TechnologyMarquee />

      {/* Collaboration models */}
      <section className="border-t border-white/[0.06] bg-[#08142B] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              Collaboration
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Flexible Ways to Work Together.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {collaborationModes.map((mode, idx) => (
              <Reveal key={mode.title} delay={idx * 0.08}>
                <div className="h-full rounded-[1.75rem] border border-white/[0.09] bg-[#050B1C]/80 p-8">
                  <span
                    className="inline-block h-1 w-10 rounded-full"
                    style={{ backgroundColor: mode.accent }}
                  />
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    {mode.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {mode.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
