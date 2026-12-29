import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatedButton } from "@/components/common/AnimatedButton";
import { HeroSceneLoader } from "@/components/hero/HeroSceneLoader";
import { siteConfig } from "@/data/site";

/**
 * Server Component hero: headline, description, CTAs, and lightweight poster
 * render IMMEDIATELY from pure HTML at 100% opacity (zero JS hydration wait).
 * Interactive Three.js ecosystem loads progressively on idle after first paint.
 */
export function HeroSection() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-x-clip bg-[#050B1C] pb-14 pt-28 sm:pt-32 lg:flex lg:items-center lg:pb-16 lg:pt-24">
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_75%_65%_at_55%_42%,#000_25%,transparent_100%)]" />
      <div className="pointer-events-none absolute -left-32 top-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.16)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute right-0 top-12 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14)_0%,transparent_70%)]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* Left commanding editorial headline — pure SSR, instant LCP */}
          <div className="relative z-10 min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#0D1B35]/75 px-4 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              <span className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-soft sm:text-[0.68rem] sm:tracking-[0.22em]">
                <span className="sm:hidden">Design · Develop · Automate · Grow</span>
                <span className="hidden sm:inline">Digital Technology Agency · Dhaka, Bangladesh</span>
              </span>
            </div>

            <h1 className="mt-7 font-display text-[clamp(2.35rem,4.35vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.038em] text-white">
              Design. Develop.{" "}
              <span className="text-brand-gradient">Automate.</span>
              <br />
              Grow Your Business.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[1.1rem]">
              From websites and mobile applications to custom software,
              intelligent automation, digital design, and marketing, we build
              connected digital solutions that help businesses move forward.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <AnimatedButton href="/contact" variant="primary">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </AnimatedButton>

              <AnimatedButton href="/virtual-team" variant="ghost">
                <span>Explore Virtual Team</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </AnimatedButton>
            </div>

            {/* Balanced service positioning ribbon */}
            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.08] pt-6 font-mono text-[0.68rem] uppercase tracking-[0.17em] text-ink-dim">
              <Link href="/services/web-development" className="text-ink-soft transition-colors hover:text-cyan">
                Web &amp; eCommerce
              </Link>
              <span>·</span>
              <Link href="/services/mobile-app-development" className="transition-colors hover:text-cyan">
                Mobile Apps
              </Link>
              <span>·</span>
              <Link href="/services/custom-software-development" className="transition-colors hover:text-cyan">
                Software
              </Link>
              <span>·</span>
              <Link href="/services/ui-ux-design" className="transition-colors hover:text-cyan">
                UI/UX
              </Link>
              <span>·</span>
              <Link href="/services/ai-automation" className="transition-colors hover:text-cyan">
                AI
              </Link>
              <span>·</span>
              <Link href="/services/digital-marketing" className="transition-colors hover:text-cyan">
                Marketing
              </Link>
            </div>
          </div>

          {/* Right progressively loaded interactive 3D ecosystem */}
          <div className="relative min-w-0 lg:col-span-6">
            <HeroSceneLoader />
          </div>
        </div>

        <div className="mt-4 hidden items-center justify-between lg:flex">
          <a
            href="#global-presence"
            className="group inline-flex items-center gap-2.5 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ink-dim transition-colors hover:text-cyan"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 transition-colors group-hover:border-cyan/40">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
            <span>Scroll to explore</span>
          </a>

          <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ink-dim">
            {siteConfig.tagline}
          </p>
        </div>
      </div>
    </section>
  );
}
