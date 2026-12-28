import { NextRequest, NextResponse } from "next/server";
import { contactInquirySchema } from "@/lib/validation";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/utils";

/**
 * Note: In-memory rate limiting protects single-instance runtimes.
 * For multi-instance serverless deployments, attach Redis / Upstash rate limiting.
 */
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many inquiries submitted recently. Please wait a few minutes or message us directly on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactInquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot triggered — silently reject spam without revealing detection
    if (data.website && data.website.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Unable to process submission." },
        { status: 400 }
      );
    }

    const formattedMessage = [
      `Hello Picova Tech! New project inquiry:`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      data.company ? `Company: ${data.company}` : null,
      `Service: ${data.service}`,
      data.service === "Virtual Team" && data.virtualTeamPackage
        ? `Virtual Team Package: ${data.virtualTeamPackage}`
        : null,
      data.budget ? `Budget: ${data.budget}` : null,
      `Project details: ${data.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = buildWhatsAppUrl(formattedMessage);
    const mailtoUrl = buildMailtoUrl(
      data.service === "Virtual Team" && data.virtualTeamPackage
        ? `Virtual Team Inquiry — ${data.virtualTeamPackage} (${data.name})`
        : `Project Inquiry — ${data.service} (${data.name})`,
      formattedMessage
    );

    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "info@picovatech.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Picova Tech <onboarding@resend.dev>";

    const sanitizeHeader = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

    if (resendKey) {
      const replyToEmail = sanitizeHeader(data.email);
      const emailSubject = sanitizeHeader(`New Inquiry: ${data.service} — ${data.name}`);

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: replyToEmail,
          subject: emailSubject,
          text: formattedMessage,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            delivered: false,
            error:
              "Automated email delivery failed right now. Your message is validated — please send it directly via WhatsApp or Email below.",
            whatsappUrl,
            mailtoUrl,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        mode: "email",
        message:
          "Thank you! Your inquiry has been successfully sent to our team. We'll get back to you shortly.",
        whatsappUrl,
      });
    }

    // Honest response when email credentials are not configured on this environment.
    // Never fakes email delivery.
    return NextResponse.json({
      ok: true,
      delivered: false,
      mode: "handoff_required",
      message:
        "Your inquiry passed validation, but direct server email delivery is not configured on this deployment yet. Please send your pre-filled brief via WhatsApp or Email below so our team receives it immediately.",
      whatsappUrl,
      mailtoUrl,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request payload. Please try again or reach us on WhatsApp.",
      },
      { status: 400 }
    );
  }
}
