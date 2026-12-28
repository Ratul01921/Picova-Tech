import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  Inbox,
  Layers,
  Megaphone,
  Minus,
  Share2,
  ShieldCheck,
  Sparkles,
  Store,
  Video,
} from "lucide-react";
import { getProjectBySlug } from "@/data/projects";
import { siteConfig } from "@/data/site";
import {
  virtualTeamComparisonRows,
  virtualTeamConsultationHref,
  virtualTeamHero,
  virtualTeamIsExternalBooking,
  virtualTeamPlans,
  virtualTeamPortfolioSlugs,
  virtualTeamPricingNotes,
  virtualTeamSeo,
  virtualTeamServices,
  virtualTeamSteps,
  virtualTeamTrial,
  virtualTeamWhoWeAre,
  type VirtualTeamService,
} from "@/data/virtual-team";
import { optimizeImageUrl, cn } from "@/lib/utils";
import { VirtualTeamFaq } from "@/components/virtual-team/VirtualTeamFaq";

export const metadata: Metadata = {
  title: {
    absolute: virtualTeamSeo.title,
  },
  description: virtualTeamSeo.description,
  alternates: { canonical: "/virtual-team" },
  openGraph: {
    title: virtualTeamSeo.title,
    description: virtualTeamSeo.description,
    url: "/virtual-team",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: virtualTeamSeo.title,
    description: virtualTeamSeo.description,
  },
};

function ServiceIcon({ name }: { name: VirtualTeamService["iconName"] }) {
  switch (name) {
    case "store":
      return <Store className="h-5 w-5" />;
    case "video":
      return <Video className="h-5 w-5" />;
    case "share":
      return <Share2 className="h-5 w-5" />;
    case "megaphone":
      return <Megaphone className="h-5 w-5" />;
    default:
      return <Inbox className="h-5 w-5" />;
  }
}

function ComparisonValue({ value }: { value: string }) {
  if (value === "No") {
    return (
      <span className="inline-flex items-center gap-1.5 text-ink-dim">
        <Minus className="h-4 w-4" aria-hidden="true" />
        <span>No</span>
      </span>
    );
  }
  if (value === "Yes") {
    return (
      <span className="inline-flex items-center gap-1.5 text-cyan">
        <Check className="h-4 w-4" aria-hidden="true" />
        <span className="text-ink-soft">Yes</span>
      </span>
    );
  }
  if (value === "Included") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/35 bg-teal/10 px-2.5 py-0.5 text-xs font-medium text-teal">
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Included</span>
      </span>
    );
  }
  return <span className="text-ink-soft">{value}</span>;
}

export default function VirtualTeamPage() {
  const portfolioProjects = virtualTeamPortfolioSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Virtual Team for Online Stores",
      description: virtualTeamSeo.description,
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: `${siteConfig.url}/virtual-team`,
      offers: [
        {
          "@type": "Offer",
          name: "2-Week Trial",
          price: "99",
          priceCurrency: "USD",
          description: virtualTeamTrial.description,
        },
        ...virtualTeamPlans.map((plan) => ({
          "@type": "Offer",
          name: plan.name,
          price: String(plan.price),
          priceCurrency: "USD",
          description: `${plan.teamHours} team hours/month. ${plan.productUploads} product uploads, ${plan.reels} reels, ${plan.socialPosts} social media posts.`,
        })),
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Virtual Team",
          item: `${siteConfig.url}/virtual-team`,
        },
      ],
    },
  ];

  const consultationLinkProps = virtualTeamIsExternalBooking
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 01 · Hero */}
      <section className="relative overflow-x-clip bg-[#050B1C] pb-20 pt-36 lg:pb-28 lg:pt-44">
        <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_60%_at_55%_25%,#000_25%,transparent_100%)]" />
        <div className="pointer-events-none absolute -left-24 top-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.16)_0%,transparent_70%)]" />
        <div className="pointer-events-none absolute right-0 top-12 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(22,217,232,0.12)_0%,transparent_70%)]" />

        <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-cyan">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{virtualTeamHero.eyebrow}</span>
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.35rem,4.8vw,4.35rem)] font-bold leading-[1.04] tracking-[-0.036em] text-white">
                Your Virtual Team for{" "}
                <span className="text-brand-gradient">Online Stores</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {virtualTeamHero.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={virtualTeamConsultationHref}
                  {...consultationLinkProps}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                >
                  <Calendar className="h-4 w-4" />
                  <span>{virtualTeamHero.primaryCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <Link
                  href="/contact?service=Virtual+Team&package=Trial"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyan/40 hover:bg-cyan/10"
                >
                  <span>{virtualTeamHero.secondaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan" />
                  <span>Shopify &amp; WooCommerce</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan" />
                  <span>No passwords required</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-cyan" />
                  <span>Cancel with 14 days&apos; notice</span>
                </span>
              </div>
            </div>

            {/* Right lightweight architectural overview card (zero WebGL overhead) */}
            <div className="min-w-0 lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.11] bg-gradient-to-br from-[#0D1B35]/90 via-[#08142B]/90 to-[#050B1C] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:p-8">
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan/15 blur-[60px]" />
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-cyan">
                  One Remote Team · Monthly Support
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3.5">
                  <div className="rounded-2xl border border-white/[0.08] bg-[#050B1C]/75 p-4">
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-ink-dim">
                      Starts at
                    </p>
                    <p className="mt-1 font-display text-3xl font-bold text-white">
                      $399
                    </p>
                    <p className="text-xs text-ink-muted">per month · 40 hrs</p>
                  </div>
                  <div className="rounded-2xl border border-cyan/30 bg-cyan/[0.08] p-4">
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-cyan">
                      2-Week Trial
                    </p>
                    <p className="mt-1 font-display text-3xl font-bold text-white">
                      $99
                    </p>
                    <p className="text-xs text-ink-soft">10 hours included</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5 text-sm text-ink-soft">
                  {virtualTeamServices.map((srv) => (
                    <li key={srv.id} className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: srv.accent }}
                        />
                        <span>{srv.title}</span>
                      </span>
                      <Check className="h-4 w-4 shrink-0 text-cyan/80" />
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs text-ink-dim">
                  Extra hours: {virtualTeamPricingNotes.extraHourLabel} each, agreed with you first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Services */}
      <section
        id="services"
        className="border-t border-white/[0.06] bg-[#08142B] py-20 lg:py-28"
      >
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              Services
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Everything Your Store Needs Every Month.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {virtualTeamServices.map((srv, idx) => (
              <div
                key={srv.id}
                className={cn(
                  "group relative overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[#050B1C]/80 p-7 transition-all duration-300 hover:border-white/20",
                  idx === 0 && "sm:col-span-2 lg:col-span-1"
                )}
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-15 blur-[55px] transition-opacity group-hover:opacity-25"
                  style={{ backgroundColor: srv.accent }}
                />
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                  style={{ color: srv.accent }}
                >
                  <ServiceIcon name={srv.iconName} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {srv.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {srv.description}
                </p>
              </div>
            ))}

            {/* 6th balanced info card */}
            <div className="flex flex-col justify-between rounded-[1.75rem] border border-cyan/25 bg-gradient-to-br from-cyan/[0.08] via-[#050B1C]/85 to-[#050B1C] p-7">
              <div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan/30 bg-cyan/10 text-cyan">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  Clear Scope &amp; Ownership
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  Two rounds of revisions per video or post. You keep full
                  ownership of every account and remove access anytime.
                </p>
              </div>
              <a
                href="#pricing"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-white"
              >
                <span>See monthly plans</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Pricing Cards & Detailed Comparison */}
      <section
        id="pricing"
        className="border-t border-white/[0.06] bg-[#050B1C] py-20 lg:py-28"
      >
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
                Pricing
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                Simple Monthly Plans.
              </h2>
            </div>
            <p className="text-sm text-ink-muted">
              Google Ads add-on: <span className="text-white">{virtualTeamPricingNotes.googleAdsAddOnLabel}</span>{" "}
              · Extra hours: <span className="text-white">{virtualTeamPricingNotes.extraHourLabel}/hour</span>
            </p>
          </div>

          {/* 3 Monthly Plan Cards */}
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {virtualTeamPlans.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  "relative flex h-full flex-col overflow-hidden rounded-[2rem] border p-7 sm:p-8",
                  plan.recommended
                    ? "border-cyan/55 bg-gradient-to-b from-[#0E2042] via-[#08142B] to-[#050B1C] shadow-[0_24px_80px_rgba(22,217,232,0.12)]"
                    : "border-white/[0.1] bg-[#08142B]/75"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {plan.name}
                  </h3>
                  {plan.recommended ? (
                    <span className="rounded-full border border-cyan/45 bg-cyan/15 px-3 py-1 font-mono text-[0.62rem] font-medium uppercase tracking-[0.16em] text-cyan">
                      Recommended
                    </span>
                  ) : null}
                </div>

                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                    {plan.priceLabel}
                  </span>
                  <span className="text-sm text-ink-muted">/month</span>
                </div>

                <p className="mt-2 inline-flex items-center gap-2 text-sm text-cyan">
                  <Clock className="h-4 w-4" />
                  <span>{plan.teamHours} team hours</span>
                </p>

                <ul className="mt-7 flex-1 space-y-3 border-t border-white/[0.08] pt-6 text-sm text-ink-soft">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>
                      Store updates:{" "}
                      <span className="text-white">{plan.storeUpdates}</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>
                      Product uploads:{" "}
                      <span className="text-white">{plan.productUploads}</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>
                      Reels (up to 60 seconds):{" "}
                      <span className="text-white">{plan.reels}</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>
                      Social media posts:{" "}
                      <span className="text-white">{plan.socialPosts}</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    {plan.inboxAdmin === "Yes" ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    ) : (
                      <Minus className="mt-0.5 h-4 w-4 shrink-0 text-ink-dim" />
                    )}
                    <span className={plan.inboxAdmin === "No" ? "text-ink-dim" : ""}>
                      Inbox and admin help: {plan.inboxAdmin}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>
                      Google Ads:{" "}
                      <span className="text-white">{plan.googleAds}</span>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>Reporting: {plan.reporting}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    <span>Contact: {plan.contact}</span>
                  </li>
                </ul>

                <Link
                  href={`/contact?service=Virtual+Team&package=${encodeURIComponent(plan.id)}`}
                  className={cn(
                    "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all",
                    plan.recommended
                      ? "bg-gradient-to-r from-[#2563EB] to-[#16D9E8] text-white hover:brightness-110"
                      : "border border-white/15 bg-white/[0.04] text-white hover:border-cyan/45 hover:bg-cyan/10"
                  )}
                >
                  <span>Choose {plan.name}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          {/* Exact PDF Pricing Notes */}
          <div className="mt-7 space-y-1.5 text-center text-sm">
            <p className="font-medium text-cyan">
              {virtualTeamPricingNotes.launchNote}
            </p>
            <p className="text-ink-muted">
              {virtualTeamPricingNotes.exclusionNote}
            </p>
          </div>

          {/* Responsive Feature Comparison Table */}
          <div className="mt-14 overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#08142B]/70">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/[0.1] bg-[#050B1C]/75">
                    <th className="px-6 py-5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">
                      Included
                    </th>
                    <th className="px-6 py-5 font-display text-base font-bold text-white">
                      Starter
                    </th>
                    <th className="bg-cyan/[0.07] px-6 py-5 font-display text-base font-bold text-white">
                      Growth{" "}
                      <span className="ml-1.5 rounded-full border border-cyan/40 bg-cyan/15 px-2 py-0.5 align-middle font-mono text-[0.6rem] uppercase tracking-[0.12em] text-cyan">
                        Recommended
                      </span>
                    </th>
                    <th className="px-6 py-5 font-display text-base font-bold text-white">
                      Full Team
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.07]">
                  {virtualTeamComparisonRows.map((row) => (
                    <tr key={row.label} className="transition-colors hover:bg-white/[0.02]">
                      <td className="px-6 py-4 font-medium text-ink-soft">
                        {row.label}
                      </td>
                      <td className="px-6 py-4">
                        <ComparisonValue value={row.starter} />
                      </td>
                      <td className="bg-cyan/[0.04] px-6 py-4">
                        <ComparisonValue value={row.growth} />
                      </td>
                      <td className="px-6 py-4">
                        <ComparisonValue value={row.fullTeam} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 04 · Two-Week Trial Banner */}
          <div className="mt-12 overflow-hidden rounded-[2rem] border border-cyan/35 bg-gradient-to-r from-[#0D1F40] via-[#08142B] to-[#1A1338] p-7 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan/35 bg-cyan/12 px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.18em] text-cyan">
                  {virtualTeamTrial.duration} · {virtualTeamTrial.hours}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                  {virtualTeamTrial.title}
                </h3>
                <p className="mt-2 text-sm text-ink-soft sm:text-base">
                  {virtualTeamTrial.description}
                </p>
              </div>
              <Link
                href="/contact?service=Virtual+Team&package=Trial"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110"
              >
                <span>{virtualTeamTrial.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Team Portfolio */}
      <section
        id="portfolio"
        className="border-t border-white/[0.06] bg-[#08142B] py-20 lg:py-28"
      >
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
                Team Portfolio
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
                Shopify Store Experience.
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-muted">
              Projects delivered by our team members, showcasing hands-on
              Shopify storefront and eCommerce experience.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {portfolioProjects.map((project) => {
              const imgSrc = optimizeImageUrl(project.desktopPreview, 720);
              return (
                <article
                  key={project.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[#050B1C]/80 transition-colors hover:border-cyan/35"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A152B]">
                    {imgSrc ? (
                      <Image
                        src={imgSrc}
                        alt={`${project.title} — ${project.category}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Layers className="h-9 w-9 text-cyan/50" />
                      </div>
                    )}
                    <span className="absolute left-3.5 top-3.5 rounded-full border border-violet/45 bg-[#050B1C]/85 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#D8B4FE] backdrop-blur-md">
                      Team Portfolio
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-ink-dim">
                      {project.category}
                    </p>
                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-muted">
                      {project.shortDescription || project.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                      <Link
                        href={project.caseStudyUrl}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:text-white"
                      >
                        <span>Case study</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      {project.projectUrl ? (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-white"
                        >
                          <span>Live site</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06 · How It Works & Who We Are */}
      <section className="border-t border-white/[0.06] bg-[#050B1C] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              How It Works
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              Three Simple Steps to Start.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {virtualTeamSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-[1.75rem] border border-white/[0.09] bg-[#08142B]/75 p-7"
              >
                <span
                  className="font-mono text-xs uppercase tracking-[0.2em]"
                  style={{ color: step.accent }}
                >
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Who We Are */}
          <div className="mt-14 rounded-[2rem] border border-white/[0.09] bg-[#08142B]/80 p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
              Who We Are
            </p>
            <p className="mt-4 max-w-4xl font-display text-xl font-medium leading-relaxed text-white sm:text-2xl">
              {virtualTeamWhoWeAre}
            </p>
          </div>
        </div>
      </section>

      {/* 07 · FAQ & Final CTA */}
      <section className="border-t border-white/[0.06] bg-[#08142B] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
                FAQ
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                Questions Before You Start.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Still unsure which plan fits your store? Book a quick 15-minute
                call and we will recommend the simplest starting point.
              </p>
              <a
                href={virtualTeamConsultationHref}
                {...consultationLinkProps}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110"
              >
                <Calendar className="h-4 w-4" />
                <span>{virtualTeamHero.primaryCtaLabel}</span>
              </a>
            </div>

            <div className="lg:col-span-8">
              <VirtualTeamFaq />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
