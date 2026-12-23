"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl("Hello Picova Tech! I have a project idea.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Picova Tech on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-cyan/30 bg-[#0D1B35]/90 px-4 py-3 text-sm font-medium text-white shadow-[0_12px_35px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 hover:border-cyan/60 hover:bg-[#132548] sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-70" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
      </span>
      <MessageCircle className="h-4 w-4 text-cyan" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
