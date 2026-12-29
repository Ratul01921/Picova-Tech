import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { getServiceBySlug, services } from "@/data/services";
import { virtualTeamPlans, virtualTeamTrial } from "@/data/virtual-team";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.tagline,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Picova Tech`,
      description: service.tagline,
      url: `/services/${service.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Picova Tech`,
      description: service.tagline,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const currentIdx = services.findIndex((s) => s.slug === service.slug);
  const nextService = services[(currentIdx + 1) % services.length];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.longDescription,
      provider: {
        "@type": "Organization",
        name: "Picova Tech",
        url: "https://www.picovatech.com",
      },
      url: `https://www.picovatech.com/services/${service.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.picovatech.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.picovatech.com/services" },
        {
          "@type": "ListItem",
          position: 3,
          name: service.title,
          item: `https://www.picovatech.com/services/${service.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative overflow-hidden bg-[#050B1C] pb-20 pt-36 lg:pb-28 lg:pt-44">
        <div
          className="pointer-events-none absolute -right-24 top-20 h-[420px] w-[420px] rounded-full opacity-15 blur-[130px]"
          style={{ backgroundColor: service.accent }}
        />

        <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-cyan"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Services</span>
          </Link>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <p
                className="font-mono text-xs uppercase tracking-[0.24em]"
                style={{ color: service.accent }}
              >
                Service {service.index}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.3rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
                {service.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-6 py-3.5 text-sm font-semibold text-white hover:brightness-110"
              >
                <span>Start this project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(service.whatsappPrompt)}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp"
                aria-label={`Chat on WhatsApp about ${service.title}`}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#25D366]/45 bg-[#25D366]/14 text-[#25D366] transition-all hover:scale-105 hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#050B1C]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="mt-12">
            <div className="relative mb-8 aspect-[16/7.5] w-full overflow-hidden rounded-[2rem] border border-white/[0.1] bg-[#050B1C]">
              <Image
                src={`/services/${service.slug}.webp`}
                alt={`${service.title} 3D illustration`}
                fill
                sizes="(max-width: 1024px) 100vw, 90vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B1C]/80 via-transparent to-transparent" />
            </div>

            <div className="grid gap-10 rounded-[2rem] border border-white/[0.09] bg-[#08142B]/80 p-8 sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h2 className="font-display text-2xl font-bold text-white">
                  Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  {service.longDescription}
                </p>

                <h3 className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                  Ideal For
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-ink-soft">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: service.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <h2 className="font-display text-2xl font-bold text-white">
                  What&apos;s Included
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {service.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-[#050B1C]/75 p-4 text-sm text-ink-soft"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: service.accent }}
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process Highlights */}
      <section className="border-t border-white/[0.06] bg-[#08142B] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              How We Deliver
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Structured Around Clear Milestones.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {service.processHighlights.map((ph, idx) => (
              <Reveal key={ph.step} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-white/[0.08] bg-[#050B1C]/75 p-7">
                  <span
                    className="font-mono text-xs"
                    style={{ color: service.accent }}
                  >
                    {ph.step}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    {ph.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {ph.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {service.faqs.length > 0 ? (
            <div className="mt-16 rounded-3xl border border-white/[0.08] bg-[#050B1C]/65 p-8 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-white">
                Common Questions
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {service.faqs.map((faq) => (
                  <div key={faq.q}>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {faq.q}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {service.slug === "digital-marketing" ? (
            <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-cyan/30 bg-gradient-to-r from-[#0D1F40] via-[#08142B] to-[#050B1C] p-7 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-cyan">
                  Ongoing Monthly Support
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                  Need ongoing Google Ads, Reels, and store updates?
                </h2>
                <p className="mt-1.5 text-sm text-ink-muted">
                  Explore our Virtual Team monthly plans from{" "}
                  {virtualTeamPlans[0].priceLabel}/month (
                  {virtualTeamPlans[0].teamHours} hrs), or try us for 2 weeks (
                  {virtualTeamTrial.hours}) for {virtualTeamTrial.priceLabel}.
                </p>
              </div>
              <Link
                href="/virtual-team"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
              >
                <span>View Virtual Team</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : null}

          <div className="mt-14 flex items-center justify-between border-t border-white/[0.08] pt-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-dim">
              Next Capability
            </span>
            <Link
              href={`/services/${nextService.slug}`}
              className="group inline-flex items-center gap-2 font-display text-xl font-bold text-white transition-colors hover:text-cyan"
            >
              <span>{nextService.title}</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
