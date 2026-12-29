"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { Reveal } from "@/components/motion/Reveal";
import { buildWhatsAppUrl } from "@/lib/utils";

const CtaAuroraCanvas = dynamic(
  () =>
    import("@/components/three/CtaAuroraCanvas").then(
      (mod) => mod.CtaAuroraCanvas
    ),
  { ssr: false }
);

export function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [loadCanvas, setLoadCanvas] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadCanvas(true);
          obs.disconnect();
        }
      },
      { rootMargin: "260px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050B1C] py-12 md:py-16 lg:py-20"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-[2.5rem] px-6 py-11 text-center sm:px-12 sm:py-14">
            {loadCanvas ? <CtaAuroraCanvas /> : null}
            <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-cyan/15 blur-[85px]" />
            <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-violet/18 blur-[85px]" />

            <div className="relative mx-auto max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-cyan">
                13 · Start a Conversation
              </p>

              <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                Your Next Big Idea{" "}
                <span className="text-brand-gradient">Starts Here.</span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                From high-performing eCommerce stores and custom web applications
                to digital marketing, we help businesses build, launch, and grow
                with confidence.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-8 py-4 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(37,99,235,0.32)] transition-all hover:brightness-110 sm:text-base"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </MagneticButton>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-cyan/45 hover:bg-white/[0.08] sm:text-base"
                >
                  <span>Explore Your Options</span>
                </Link>

                <a
                  href={buildWhatsAppUrl(
                    "Hello Picova Tech! I have a project idea and would like to discuss it."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Chat on WhatsApp"
                  aria-label="Chat with Picova Tech on WhatsApp"
                  className="inline-flex h-13 w-13 items-center justify-center rounded-full border border-[#25D366]/45 bg-[#25D366]/14 text-[#25D366] transition-all hover:scale-105 hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#050B1C]"
                >
                  <WhatsAppIcon className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
