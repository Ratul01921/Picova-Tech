"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, Calendar, CheckCircle2, ChevronDown, Mail, MessageCircle, Send } from "lucide-react";
import { services } from "@/data/services";
import {
  virtualTeamBookingUrl,
  virtualTeamPackageOptions,
  type VirtualTeamPackageId,
} from "@/data/virtual-team";
import { contactInquirySchema } from "@/lib/validation";
import { cn } from "@/lib/utils";

const VIRTUAL_TEAM_SERVICE = "Virtual Team";
const serviceOptions = [
  ...services.map((s) => ({ key: s.slug, label: s.title })),
  { key: "virtual-team", label: VIRTUAL_TEAM_SERVICE },
];

const validPackages = new Set<string>(virtualTeamPackageOptions.map((p) => p.id));

const budgetOptions = [
  "Not sure yet",
  "Starter website",
  "Growth / E-commerce",
  "Custom software / App",
  "Ongoing support",
];

interface ApiResponse {
  ok: boolean;
  delivered?: boolean;
  mode?: "email" | "handoff_required";
  message?: string;
  error?: string;
  whatsappUrl?: string;
  mailtoUrl?: string;
  fieldErrors?: Record<string, string[]>;
}

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const searchParams = useSearchParams();
  const qpService = searchParams.get("service")?.trim() ?? "";
  const qpPackage = searchParams.get("package")?.trim() ?? "";
  const qpIntent = searchParams.get("intent")?.trim() ?? "";

  const matchedService = serviceOptions.find(
    (opt) => opt.label.toLowerCase() === qpService.toLowerCase()
  )?.label;
  const matchedPkg = virtualTeamPackageOptions.find(
    (p) => p.id.toLowerCase() === qpPackage.toLowerCase()
  )?.id;
  const isConsultation = qpIntent === "consultation";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(
    matchedPkg || isConsultation
      ? VIRTUAL_TEAM_SERVICE
      : matchedService || defaultService || services[0].title
  );
  const [virtualTeamPackage, setVirtualTeamPackage] =
    useState<VirtualTeamPackageId>(matchedPkg ?? "Growth");
  const [budget, setBudget] = useState(budgetOptions[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ApiResponse | null>(null);

  const isVirtualTeam = service === VIRTUAL_TEAM_SERVICE;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    setFieldErrors({});

    const payload = {
      name,
      email,
      phone,
      company,
      service,
      virtualTeamPackage: isVirtualTeam ? virtualTeamPackage : "",
      budget,
      message,
      website,
    };

    const parsed = contactInquirySchema.safeParse(payload);
    if (!parsed.success) {
      const mapped: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!mapped[key]) mapped[key] = issue.message;
      }
      setFieldErrors(mapped);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as ApiResponse;
      setResult(data);

      if (data.fieldErrors) {
        const mapped: Record<string, string> = {};
        for (const [k, v] of Object.entries(data.fieldErrors)) {
          if (v[0]) mapped[k] = v[0];
        }
        setFieldErrors(mapped);
      }

      if (data.ok && data.delivered) {
        setName("");
        setEmail("");
        setPhone("");
        setCompany("");
        setMessage("");
      }
    } catch {
      setResult({
        ok: false,
        error:
          "Network error submitting the form. Please try again or chat with us directly on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-[2rem] border border-white/[0.1] bg-[#08142B]/85 p-6 sm:p-9"
    >
      {/* Hidden anti-spam honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave blank</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Service selection pills */}
      <div>
        <span className="block text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
          What would you like to build?
        </span>
        <div className="mt-3 flex flex-wrap gap-2">
          {serviceOptions.map((item) => {
            const active = service === item.label;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setService(item.label);
                  if (item.label === VIRTUAL_TEAM_SERVICE && !validPackages.has(virtualTeamPackage)) {
                    setVirtualTeamPackage("Growth");
                  }
                }}
                aria-pressed={active}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-xs font-medium transition-all sm:text-sm",
                  active
                    ? "border-cyan/60 bg-cyan/14 text-white"
                    : "border-white/10 bg-white/[0.03] text-ink-muted hover:border-white/25 hover:text-white"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Virtual Team package selector */}
      {isVirtualTeam ? (
        <div className="rounded-2xl border border-cyan/25 bg-cyan/[0.05] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="block text-xs font-medium uppercase tracking-[0.16em] text-cyan">
              Select Virtual Team Package
            </span>
            {virtualTeamBookingUrl ? (
              <a
                href={virtualTeamBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan hover:text-white"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Book a free 15-minute call</span>
              </a>
            ) : isConsultation ? (
              <span className="text-xs text-ink-soft">
                Request your free 15-minute call below
              </span>
            ) : null}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {virtualTeamPackageOptions.map((pkg) => {
              const active = virtualTeamPackage === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setVirtualTeamPackage(pkg.id)}
                  aria-pressed={active}
                  className={cn(
                    "flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all",
                    active
                      ? "border-cyan bg-cyan/15 text-white shadow-[0_0_18px_rgba(22,217,232,0.14)]"
                      : "border-white/12 bg-[#050B1C]/75 text-ink-muted hover:border-white/30 hover:text-white"
                  )}
                >
                  <span className="text-sm font-semibold">{pkg.label}</span>
                  <span className="mt-0.5 text-[0.7rem] text-ink-dim">
                    {pkg.priceNote}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-ink-soft"
          >
            Full Name <span className="text-cyan">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={cn(
              "mt-2 w-full rounded-xl border bg-[#050B1C] px-4 py-3 text-sm text-white placeholder:text-ink-dim focus:border-cyan focus:outline-none",
              fieldErrors.name ? "border-[#FF6B6B]" : "border-white/12"
            )}
          />
          {fieldErrors.name ? (
            <p className="mt-1.5 text-xs text-[#FF8A8A]">{fieldErrors.name}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-ink-soft"
          >
            Email Address <span className="text-cyan">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={cn(
              "mt-2 w-full rounded-xl border bg-[#050B1C] px-4 py-3 text-sm text-white placeholder:text-ink-dim focus:border-cyan focus:outline-none",
              fieldErrors.email ? "border-[#FF6B6B]" : "border-white/12"
            )}
          />
          {fieldErrors.email ? (
            <p className="mt-1.5 text-xs text-[#FF8A8A]">{fieldErrors.email}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-medium text-ink-soft"
          >
            Phone / WhatsApp <span className="text-ink-dim">(optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 1XXX-XXXXXX"
            className="mt-2 w-full rounded-xl border border-white/12 bg-[#050B1C] px-4 py-3 text-sm text-white placeholder:text-ink-dim focus:border-cyan focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-medium text-ink-soft"
          >
            Company / Brand <span className="text-ink-dim">(optional)</span>
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization or startup"
            className="mt-2 w-full rounded-xl border border-white/12 bg-[#050B1C] px-4 py-3 text-sm text-white placeholder:text-ink-dim focus:border-cyan focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-budget"
          className="block text-xs font-medium text-ink-soft"
        >
          Estimated Scope
        </label>
        <div className="relative mt-2">
          <select
            id="contact-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full appearance-none rounded-xl border border-white/12 bg-[#050B1C] py-3 pl-4 pr-11 text-sm text-white focus:border-cyan focus:outline-none"
          >
            {budgetOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-[#050B1C]">
                {opt}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium text-ink-soft"
        >
          Project Details <span className="text-cyan">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your goals, audience, timeline, and what you want to build..."
          className={cn(
            "mt-2 w-full resize-y rounded-xl border bg-[#050B1C] px-4 py-3 text-sm text-white placeholder:text-ink-dim focus:border-cyan focus:outline-none",
            fieldErrors.message ? "border-[#FF6B6B]" : "border-white/12"
          )}
        />
        {fieldErrors.message ? (
          <p className="mt-1.5 text-xs text-[#FF8A8A]">{fieldErrors.message}</p>
        ) : null}
      </div>

      {/* Honest response panel */}
      {result ? (
        <div
          role={result.ok ? "status" : "alert"}
          className={cn(
            "rounded-2xl border p-5 text-sm leading-relaxed",
            result.ok && result.delivered
              ? "border-teal/40 bg-teal/10 text-[#C8FFF3]"
              : result.ok && !result.delivered
                ? "border-cyan/35 bg-cyan/[0.08] text-ink-soft"
                : "border-[#FF6B6B]/40 bg-[#FF6B6B]/10 text-[#FFD0D0]"
          )}
        >
          <div className="flex items-start gap-3">
            {result.ok && result.delivered ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-cyan" />
            )}
            <div className="space-y-3">
              <p>{result.message || result.error}</p>
              {(result.whatsappUrl || result.mailtoUrl) && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {result.whatsappUrl ? (
                    <a
                      href={result.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-teal px-4 py-2 text-xs font-semibold text-[#050B1C] transition-colors hover:bg-cyan"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                  ) : null}
                  {result.mailtoUrl ? (
                    <a
                      href={result.mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-cyan/40"
                    >
                      <Mail className="h-4 w-4 text-cyan" />
                      <span>Open Email Client</span>
                    </a>
                  ) : null}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-8 py-3.5 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? "Validating & Sending..." : "Submit Inquiry"}</span>
        </button>

        <p className="text-xs text-ink-dim">
          Protected with server-side validation & spam filtering.
        </p>
      </div>
    </form>
  );
}
