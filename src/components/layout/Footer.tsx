import Link from "next/link";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { Mail, MapPin, Phone } from "lucide-react";
import { PicovaLogo } from "@/components/brand/PicovaMark";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/utils";

function SocialIcon({ id }: { id: string }) {
  switch (id) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.5-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.7v8h3.5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.9" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="1" className="fill-current stroke-none" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M18.2 3h2.9l-6.4 7.3L22 21h-5.8l-4.5-6-5.2 6H3.6l6.8-7.8L3.4 3h5.9l4.1 5.4L18.2 3Zm-1 16.3h1.6L8.3 4.6H6.6l10.6 14.7Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.9 8.9a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM5.3 10.4h3.2V19H5.3v-8.6Zm5.2 0h3v1.2h.1c.4-.8 1.5-1.5 3-1.5 3.2 0 3.8 2 3.8 4.7V19h-3.2v-3.7c0-.9 0-2-1.3-2s-1.5 1-1.5 2V19h-3.2v-8.6Z" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#040816]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />

      <div className="mx-auto w-full max-w-[1400px] px-5 pb-8 pt-12 sm:px-8 lg:px-10 lg:pt-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <PicovaLogo showTagline />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink-muted">
              &ldquo;{siteConfig.quote}&rdquo; Established in {siteConfig.established} in{" "}
              {siteConfig.location}, building practical web platforms, apps, software,
              design systems, and digital brand experiences.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Picova Tech on ${social.label}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-ink-muted transition-all duration-200 hover:border-cyan/40 hover:bg-cyan/10 hover:text-white"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ink-muted">
              {[
                ...siteConfig.navigation,
                { label: "Careers", href: "/careers" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-cyan"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ink-muted">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-cyan"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink-soft">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-ink-muted">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-cyan" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-cyan" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet" />
                <span>{siteConfig.location}</span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl("Hello Picova Tech! I have a project idea.")}
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp"
                aria-label="Chat with Picova Tech on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#25D366]/40 bg-[#25D366]/12 text-[#25D366] transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#050B1C]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-ink-dim sm:flex-row sm:items-center sm:pr-40">
          <p>
            © {siteConfig.established} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.2em] text-ink-muted">
            {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
