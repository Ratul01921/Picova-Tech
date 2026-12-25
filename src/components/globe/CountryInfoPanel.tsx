"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, Compass, MapPin, X } from "lucide-react";
import { CountryFlag } from "@/components/common/CountryFlag";
import {
  universalCollaborationMessage,
  universalServiceCategories,
  type MarketLocation,
} from "@/data/markets";
import { cn } from "@/lib/utils";

interface CountryInfoPanelProps {
  market: MarketLocation;
  isDefault: boolean;
  onReset: () => void;
}

export function CountryInfoPanel({
  market,
  isDefault,
  onReset,
}: CountryInfoPanelProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={market.id}
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel relative overflow-hidden rounded-[2rem] p-6 sm:p-8"
      >
        <div
          className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-22 blur-[65px]"
          style={{ backgroundColor: market.accent }}
        />

        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.18em]",
                market.isHomeBase
                  ? "border-cyan/40 bg-cyan/12 text-cyan"
                  : "border-violet/35 bg-violet/10 text-[#C9B6FF]"
              )}
            >
              {market.isHomeBase ? (
                <MapPin className="h-3 w-3" />
              ) : (
                <Compass className="h-3 w-3" />
              )}
              {market.statusLabel}
            </span>

            {!isDefault ? (
              <button
                type="button"
                onClick={onReset}
                aria-label="Return to default Bangladesh home base"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-ink-muted transition-colors hover:border-cyan/40 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <div className="mt-5 flex items-center gap-3.5">
            <CountryFlag
              code={market.code}
              size={34}
              className="ring-2 ring-white/15"
            />
            <div>
              <h3 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                {market.country}
              </h3>
              <p className="mt-0.5 text-xs text-ink-dim">{market.regionLabel}</p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            {universalCollaborationMessage}
          </p>

          <p className="mt-2.5 text-xs leading-relaxed text-ink-dim">
            {market.description}
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs text-ink-soft">
            <Clock className="h-3.5 w-3.5 text-cyan" />
            <span>{market.timezoneNote}</span>
          </div>

          <div className="mt-5 border-t border-white/[0.08] pt-5">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink-dim">
              All Six Services Available
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {universalServiceCategories.map((srv) => (
                <span
                  key={srv}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-ink-soft"
                >
                  {srv}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan transition-colors hover:text-white"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            {!market.isHomeBase ? (
              <span className="text-[0.68rem] text-ink-dim">
                Proposed market · No local office
              </span>
            ) : null}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
