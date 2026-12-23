"use client";

import { Component, ReactNode, Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { HeroPSculpture } from "@/components/three/HeroPSculpture";
import { PicovaMark } from "@/components/brand/PicovaMark";

const emptySubscribe = () => () => {};
const subscribeMobile = (cb: () => void) => {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getIsMobile = () => window.matchMedia("(max-width: 767px)").matches;

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function HeroFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute h-64 w-64 rounded-full bg-cyan/15 blur-[90px]" />
      <div className="absolute h-56 w-56 translate-x-10 translate-y-6 rounded-full bg-violet/20 blur-[90px]" />
      <div className="relative flex items-center justify-center rounded-[2.5rem] border border-white/12 bg-[#0D1B35]/60 p-12 backdrop-blur-xl">
        <PicovaMark size={156} />
      </div>
    </div>
  );
}

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isMobile = useSyncExternalStore(subscribeMobile, getIsMobile, () => false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[360px] w-full overflow-hidden sm:h-[460px] lg:h-[600px]"
      aria-label="Interactive 3D geometric Picova Tech emblem"
    >
      {/* Subtle layered studio ambient glow behind sculpture */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[62%] w-[62%] rounded-full bg-gradient-to-tr from-[#2563EB]/25 via-[#16D9E8]/14 to-[#8B5CF6]/20 blur-[95px]" />
      </div>

      {!mounted ? (
        <HeroFallback />
      ) : (
        <CanvasErrorBoundary fallback={<HeroFallback />}>
          <Canvas
            frameloop={inView ? "always" : "never"}
            dpr={isMobile ? [1, 1.35] : [1, 1.85]}
            camera={{ position: [0, 0.05, 5.4], fov: 40 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            style={{ background: "transparent" }}
          >
            <Suspense fallback={null}>
              <HeroPSculpture
                isMobile={isMobile}
                reducedMotion={Boolean(prefersReduced)}
              />
            </Suspense>
          </Canvas>
        </CanvasErrorBoundary>
      )}
    </div>
  );
}
