"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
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
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#050B1C] py-24 lg:py-36">
      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="glass-panel relative overflow-hidden rounded-[2.5rem] px-7 py-16 text-center sm:px-14 sm:py-24">
            <CtaAuroraCanvas />
            <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-cyan/15 blur-[85px]" />
            <div className="pointer-events-none absolute -right-20 bottom-0 h-56 w-56 rounded-full bg-violet/18 blur-[85px]" />

            <div className="relative mx-auto max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-cyan">
                12 · Start a Conversation
              </p>

              <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                Let&apos;s Build Something{" "}
                <span className="text-brand-gradient">Extraordinary.</span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Have an ambitious idea? Let&apos;s turn it into a powerful
                digital experience — with a clear plan and honest quote before
                any work starts.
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

                <a
                  href={buildWhatsAppUrl(
                    "Hello Picova Tech! I have a project idea and would like to discuss it."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/18 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-teal/50 hover:bg-teal/10 sm:text-base"
                >
                  <MessageCircle className="h-4 w-4 text-teal" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
