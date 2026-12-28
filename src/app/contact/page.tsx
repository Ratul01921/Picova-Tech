import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Picova Tech. Send a validated project inquiry or reach us directly on WhatsApp (01575847515) or email (info@picovatech.com).",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Picova Tech",
    description:
      "Start a project with Picova Tech via our validated inquiry form, email, or WhatsApp.",
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Picova Tech",
    description:
      "Start a project with Picova Tech via our validated inquiry form, email, or WhatsApp.",
  },
};

const nextSteps = [
  "You send us a message via the form, WhatsApp, or email.",
  "We ask about your goals, users, timeline, and budget.",
  "You get a clear plan and quote before any work starts.",
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-[#050B1C] pb-24 pt-36 lg:pb-32 lg:pt-44">
      <div className="grid-backdrop pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_70%_55%_at_50%_20%,#000_25%,transparent_100%)]" />
      <div className="pointer-events-none absolute right-[-8%] top-32 h-[400px] w-[400px] rounded-full bg-cyan/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
            Contact Us
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.3rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
            Have an Idea?{" "}
            <span className="text-brand-gradient">Let&apos;s Turn It Into Reality.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Tell us what you want to build. We&apos;ll help you choose the right
            digital solution for your business.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Reveal delay={0.08} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[520px] rounded-[2rem] border border-white/[0.1] bg-[#08142B]/85 p-9" />
              }
            >
              <ContactForm />
            </Suspense>
          </Reveal>

          <Reveal delay={0.14} className="space-y-6 lg:col-span-5">
            <div className="rounded-[2rem] border border-white/[0.09] bg-[#08142B]/80 p-7 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                Direct Channels
              </p>

              <div className="mt-6 space-y-5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-[#050B1C]/70 p-4 transition-colors hover:border-cyan/40"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-ink-dim">Email</p>
                    <p className="mt-0.5 font-medium text-white group-hover:text-cyan">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.phoneHref}
                  className="group flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-[#050B1C]/70 p-4 transition-colors hover:border-cyan/40"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 text-[#7FB2FF]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-ink-dim">Phone</p>
                    <p className="mt-0.5 font-medium text-white group-hover:text-cyan">
                      {siteConfig.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-[#050B1C]/70 p-4">
                  <div>
                    <p className="text-xs text-[#25D366]/90">Instant Messaging</p>
                    <p className="mt-0.5 font-medium text-white">
                      {siteConfig.phoneDisplay}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      "Hello Picova Tech! I have a project idea and would like to chat."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Chat on WhatsApp"
                    aria-label="Chat with Picova Tech on WhatsApp"
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#25D366]/45 bg-[#25D366]/14 text-[#25D366] transition-all hover:scale-105 hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#050B1C]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </a>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-[#050B1C]/70 p-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet/12 text-[#C4B5FD]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs text-ink-dim">Home Base</p>
                    <p className="mt-0.5 font-medium text-white">
                      {siteConfig.location} (UTC+6)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/[0.09] bg-[#08142B]/80 p-7 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                What Happens Next
              </p>
              <ol className="mt-5 space-y-4">
                {nextSteps.map((step, i) => (
                  <li key={step} className="flex gap-4 text-sm text-ink-muted">
                    <span className="font-mono text-xs text-cyan pt-0.5">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
