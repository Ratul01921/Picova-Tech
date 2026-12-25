"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { PicovaMark } from "@/components/brand/PicovaMark";

const Hero3DScene = dynamic(
  () => import("@/components/hero/Hero3DScene").then((mod) => mod.Hero3DScene),
  { ssr: false }
);

function HeroStaticPoster() {
  return (
    <div
      role="img"
      className="relative flex h-[380px] w-full items-center justify-center sm:h-[490px] lg:h-[620px]"
      aria-label="Picova Tech 3D digital ecosystem preview"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.22)_0%,rgba(22,217,232,0.1)_36%,rgba(139,92,246,0.08)_56%,transparent_72%)]" />
      <div className="pointer-events-none absolute h-72 w-72 rounded-full border border-cyan/20 sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute h-88 w-88 rounded-full border border-dashed border-violet/20 sm:h-[440px] sm:w-[440px]" />
      <div className="relative flex items-center justify-center rounded-[2.5rem] border border-white/12 bg-[#0D1B35]/55 p-11 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-14">
        <PicovaMark size={136} />
      </div>
    </div>
  );
}

/**
 * Progressively mounts the interactive Three.js + R3F + Drei ecosystem on the
 * first real user gesture (pointermove, pointerdown, scroll, touchstart, or keydown).
 * Keeps initial FCP/LCP crisp and prevents the 840 KB WebGL bundle from locking the
 * main thread on cold page loads or low-powered mobile devices.
 */
export function HeroSceneLoader() {
  const [shouldLoad3D, setShouldLoad3D] = useState(false);

  useEffect(() => {
    let triggered = false;

    const cleanup = () => {
      window.removeEventListener("pointermove", triggerNow);
      window.removeEventListener("pointerdown", triggerNow);
      window.removeEventListener("scroll", triggerNow);
      window.removeEventListener("keydown", triggerNow);
      window.removeEventListener("touchstart", triggerNow);
    };

    const triggerNow = () => {
      if (triggered) return;
      triggered = true;
      cleanup();
      setShouldLoad3D(true);
    };

    window.addEventListener("pointermove", triggerNow, { passive: true, once: true });
    window.addEventListener("pointerdown", triggerNow, { passive: true, once: true });
    window.addEventListener("scroll", triggerNow, { passive: true, once: true });
    window.addEventListener("keydown", triggerNow, { once: true });
    window.addEventListener("touchstart", triggerNow, { passive: true, once: true });

    return cleanup;
  }, []);

  if (!shouldLoad3D) {
    return <HeroStaticPoster />;
  }

  return <Hero3DScene />;
}
