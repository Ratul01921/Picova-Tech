"use client";

import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl("Hello Picova Tech! I have a project idea.")}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat on WhatsApp"
      aria-label="Chat with Picova Tech on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full border border-[#25D366]/45 bg-[#0D1B35]/92 text-[#25D366] shadow-[0_12px_35px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#050B1C] sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
