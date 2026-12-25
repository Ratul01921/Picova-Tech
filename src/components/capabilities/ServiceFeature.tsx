"use client";

import { useState } from "react";
import Image from "next/image";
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
import type { ServiceItem } from "@/data/services";
import { TiltCard } from "@/components/motion/TiltCard";
import { cn } from "@/lib/utils";

function ServiceIcon({
  name,
  className,
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "code":
      return <Code2 className={className} />;
    case "smartphone":
      return <Smartphone className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "palette":
      return <Palette className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    default:
      return <TrendingUp className={className} />;
  }
}

const serviceArtworkMap: Record<string, { src: string; alt: string }> = {
  "web-development": {
    src: "/services/web-development.webp",
    alt: "3D studio illustration of translucent desktop browser storefront and synchronized mobile preview",
  },
  "mobile-app-development": {
    src: "/services/mobile-app-development.webp",
    alt: "3D studio illustration of dual titanium smartphones with floating layered mobile app UI panels",
  },
  "custom-software-development": {
    src: "/services/custom-software-development.webp",
    alt: "3D studio illustration of interlocking software architecture modules and glowing database tiers",
  },
  "ui-ux-design": {
    src: "/services/ui-ux-design.webp",
    alt: "3D studio illustration of exploded-view frosted glass interface layers and design system spheres",
  },
  "ai-automation": {
    src: "/services/ai-automation.webp",
    alt: "3D studio illustration of luminous central neural core surrounded by connected automation nodes",
  },
  "digital-marketing": {
    src: "/services/digital-marketing.webp",
    alt: "3D studio illustration of glass analytics panel with rising growth bars and campaign beacon",
  },
};

const serviceHighlights: Record<string, string[]> = {
  "web-development": ["Shopify", "WordPress", "Next.js / MERN", "Laravel / Django"],
  "mobile-app-development": ["Android & iOS", "React Native", "Flutter", "API Integration"],
  "custom-software-development": ["SaaS", "ERP & CRM", "Dashboards", "REST APIs"],
  "ui-ux-design": ["Web & App UI", "Prototyping", "Design Systems", "Branding"],
  "ai-automation": ["AI Integration", "Chatbots", "Workflows", "Automation"],
  "digital-marketing": ["Meta Ads", "Google Ads", "SEO", "Analytics"],
};

interface ServiceFeatureProps {
  service: ServiceItem;
  isFeatured?: boolean;
  className?: string;
}

export function ServiceFeature({
  service,
  isFeatured = false,
  className,
}: ServiceFeatureProps) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const artwork = serviceArtworkMap[service.slug];
  const tags = serviceHighlights[service.slug] ?? [];

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <TiltCard maxTilt={isFeatured ? 2.2 : 3.0} className={cn("h-full", className)}>
      <Link
        href={`/services/${service.slug}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
        className={cn(
          "group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white/[0.1] bg-[#060E21] transition-colors duration-300 hover:border-white/25"
        )}
      >
        {/* Cursor-following subtle radial light */}
        <div
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, ${service.accent}1C, transparent 70%)`,
          }}
        />

        {/* Cohesive 3D Studio Render Artwork Header */}
        {artwork ? (
          <div
            className={cn(
              "relative w-full overflow-hidden bg-[#050B1C]",
              isFeatured ? "aspect-[16/8.2]" : "aspect-[16/9.2]"
            )}
          >
            <Image
              src={artwork.src}
              alt={artwork.alt}
              fill
              sizes={
                isFeatured
                  ? "(max-width: 1024px) 100vw, 58vw"
                  : "(max-width: 1024px) 100vw, 48vw"
              }
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
            {/* Seamless bottom vignette blending the 3D render directly into the dark card body */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#060E21] via-[#060E21]/18 to-transparent" />

            <div className="absolute left-5 top-5 z-20 flex items-center gap-3 sm:left-6 sm:top-6">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#050B1C]/78 backdrop-blur-md transition-transform duration-300 group-hover:scale-105"
                style={{ color: service.accent }}
              >
                <ServiceIcon name={service.iconName} className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-white/12 bg-[#050B1C]/72 px-2.5 py-1 font-mono text-[0.62rem] text-ink-soft backdrop-blur-md">
                {service.index}
              </span>
            </div>
          </div>
        ) : null}

        {/* Editorial Card Content Body */}
        <div className={cn("relative z-20 flex flex-1 flex-col justify-between", isFeatured ? "p-7 pt-2 sm:p-9 sm:pt-2" : "p-6 pt-2 sm:p-7 sm:pt-2")}>
          <div>
            <h3
              className={cn(
                "font-display font-bold tracking-tight text-white transition-colors group-hover:text-cyan",
                isFeatured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
              )}
            >
              {service.slug === "web-development"
                ? "Web & eCommerce Development"
                : service.title}
            </h3>

            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
              {service.slug === "web-development"
                ? "Complete Shopify stores, WordPress & WooCommerce websites, and custom full-stack web applications built for speed, clarity, and growth."
                : service.summary}
            </p>

            {tags.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.09] bg-white/[0.035] px-2.5 py-0.5 font-mono text-[0.62rem] text-ink-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-sm font-medium text-ink-soft">
            <span className="transition-colors group-hover:text-white">
              Explore {service.slug === "web-development" ? "Web & eCommerce" : service.shortTitle}
            </span>
            <ArrowUpRight className="h-4 w-4 text-ink-dim transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" />
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
