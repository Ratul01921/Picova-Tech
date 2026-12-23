"use client";

import { Component, ReactNode, Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { Globe2 } from "lucide-react";
import { InteractiveGlobe } from "@/components/three/InteractiveGlobe";

const emptySubscribe = () => () => {};
const subscribeMobile = (cb: () => void) => {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getIsMobile = () => window.matchMedia("(max-width: 767px)").matches;

class GlobeErrorBoundary extends Component<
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

function GlobeFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-cyan/25 bg-gradient-to-br from-[#0D1B35] via-[#07142C] to-[#040A19] shadow-[0_0_90px_rgba(22,217,232,0.18)]">
        <div className="absolute inset-4 rounded-full border border-dashed border-cyan/25" />
        <div className="absolute inset-12 rounded-full border border-blue-500/20" />
        <Globe2 className="h-20 w-20 text-cyan/60" />
      </div>
    </div>
  );
}

interface GlobeCanvasProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export function GlobeCanvas({ selectedId, onSelect }: GlobeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isMobile = useSyncExternalStore(subscribeMobile, getIsMobile, () => false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05, rootMargin: "120px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[360px] w-full overflow-hidden cursor-grab active:cursor-grabbing sm:h-[460px] lg:h-[540px]"
      aria-label="Interactive 3D globe showing Bangladesh home base and proposed target markets"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[68%] w-[68%] rounded-full bg-[radial-gradient(circle,rgba(22,217,232,0.14)_0%,rgba(37,99,235,0.1)_45%,transparent_75%)] blur-[60px]" />
      </div>

      {!mounted ? (
        <GlobeFallback />
      ) : (
        <GlobeErrorBoundary fallback={<GlobeFallback />}>
          <Canvas
            frameloop={inView ? "always" : "never"}
            dpr={isMobile ? [1, 1.3] : [1, 1.75]}
            camera={{ position: [0, 0, isMobile ? 6.1 : 5.4], fov: 44 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            style={{ background: "transparent" }}
          >
            <Suspense fallback={null}>
              <InteractiveGlobe
                selectedId={selectedId}
                onSelect={onSelect}
                isMobile={isMobile}
                reducedMotion={Boolean(prefersReduced)}
              />
            </Suspense>
          </Canvas>
        </GlobeErrorBoundary>
      )}
    </div>
  );
}
