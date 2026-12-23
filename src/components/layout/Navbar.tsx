"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PicovaLogo } from "@/components/brand/PicovaMark";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.08] bg-[#050B1C]/82 py-3 backdrop-blur-xl"
            : "bg-transparent py-5"
        )}
      >
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            aria-label="Picova Tech Home"
            className="group focus-visible:rounded-lg"
          >
            <PicovaLogo className="transition-transform duration-300 group-hover:scale-[1.02]" />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#08142B]/70 px-2 py-1.5 backdrop-blur-md lg:flex"
          >
            {siteConfig.navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                    active
                      ? "text-white"
                      : "text-ink-muted hover:text-white"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-cyan/25 bg-white/[0.08]"
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full border border-cyan/35 bg-gradient-to-r from-[#2563EB] to-[#16D9E8]/90 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpenPathname((prev) => (prev === pathname ? null : pathname))}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0D1B35]/80 text-white backdrop-blur-md transition-colors hover:border-cyan/40 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-[45] bg-[#050B1C]/96 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
              <nav aria-label="Mobile" className="flex flex-col gap-2">
                {siteConfig.navigation.map((item, idx) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.32 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpenPathname(null)}
                        className={cn(
                          "flex items-center justify-between border-b border-white/[0.08] py-4 font-display text-3xl font-semibold tracking-tight transition-colors",
                          active ? "text-cyan" : "text-white hover:text-cyan"
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-ink-dim">
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.24, duration: 0.32 }}
                  className="pt-6"
                >
                  <Link
                    href="/contact"
                    onClick={() => setOpenPathname(null)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#16D9E8] px-6 py-4 text-base font-semibold text-white"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-5 w-5" />
                  </Link>
                </motion.div>
              </nav>

              <div className="space-y-3 border-t border-white/[0.08] pt-6 text-sm text-ink-muted">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-cyan">
                  {siteConfig.tagline}
                </p>
                <div className="flex flex-col gap-1">
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                    {siteConfig.email}
                  </a>
                  <a href={siteConfig.phoneHref} className="hover:text-white">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
