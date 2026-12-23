"use client";

import { Component, ReactNode, Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { HeroPSculpture } from "@/components/three/HeroPSculpture";
import {
  FloatingServiceObjects,
  heroServiceNodes,
} from "@/components/hero/FloatingServiceObjects";
import { PicovaMark } from "@/components/brand/PicovaMark";

const emptySubscribe = () => () => {};
const subscribeMobile = (cb: () => void) => {
  const mq = window.matchMedia("(max-width: 767px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getIsMobile = () => window.matchMedia("(max-width: 767px)").matches;

class SceneErrorBoundary extends Component<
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
      <div className="absolute h-72 w-72 rounded-full bg-cyan/15 blur-[100px]" />
      <div className="relative flex items-center justify-center rounded-[2.5rem] border border-white/12 bg-[#0D1B35]/60 p-12 backdrop-blur-xl">
        <PicovaMark size={156} />
      </div>
    </div>
  );
}

function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  useFrame((state, delta) => {
    if (reducedMotion) return;
    const damp = Math.min(1, delta * 2.2);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.45, damp);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, state.pointer.y * 0.28 + 0.08, damp);
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}

export function Hero3DScene() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isMobile = useSyncExternalStore(subscribeMobile, getIsMobile, () => false);
  const prefersReduced = useReducedMotion();

  const hoveredMeta = heroServiceNodes.find((n) => n.id === hoveredId) ?? null;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-[390px] w-full overflow-hidden sm:h-[500px] lg:h-[640px]"
      aria-label="Interactive 3D Picova Tech digital ecosystem"
    >
      {/* Layered cinematic lighting glow behind ecosystem */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[68%] w-[68%] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.22)_0%,rgba(22,217,232,0.12)_38%,rgba(139,92,246,0.12)_65%,transparent_80%)] blur-[70px]" />
      </div>

      {!mounted ? (
        <HeroFallback />
      ) : (
        <SceneErrorBoundary fallback={<HeroFallback />}>
          <Canvas
            frameloop={inView ? "always" : "never"}
            dpr={isMobile ? [1, 1.3] : [1, 1.8]}
            camera={{ position: [0, 0.08, isMobile ? 7.4 : 6.7], fov: 42 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            style={{ background: "transparent" }}
          >
            <Suspense fallback={null}>
              <Environment resolution={256} frames={1}>
                <Lightformer form="rect" intensity={2.2} position={[5, 5, 4]} scale={[8, 4, 1]} color="#16D9E8" />
                <Lightformer form="rect" intensity={1.9} position={[-5, 3, 3]} scale={[6, 5, 1]} color="#8B5CF6" />
                <Lightformer form="ring" intensity={1.8} position={[3, -3, 2]} scale={6} color="#FF8738" />
                <Lightformer form="rect" intensity={1.5} position={[0, 4, -5]} scale={[10, 4, 1]} color="#2563EB" />
              </Environment>

              <CameraRig reducedMotion={Boolean(prefersReduced)} />

              {/* Central Picova P Sculpture scaled elegantly to frame the ecosystem */}
              <group scale={isMobile ? 0.72 : 0.74}>
                <HeroPSculpture
                  isMobile={isMobile}
                  reducedMotion={Boolean(prefersReduced)}
                />
              </group>

              {/* Six sculpted orbiting 3D service objects */}
              <FloatingServiceObjects
                hoveredId={hoveredId}
                onHover={setHoveredId}
                onSelect={(slug) => router.push(`/services/${slug}`)}
                isMobile={isMobile}
                reducedMotion={Boolean(prefersReduced)}
              />
            </Suspense>
          </Canvas>
        </SceneErrorBoundary>
      )}

      {/* Interactive capability readout badge on hover */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center sm:bottom-5">
        <AnimatePresence mode="wait">
          {hoveredMeta ? (
            <motion.div
              key={hoveredMeta.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-3 rounded-full border border-white/18 bg-[#08142B]/90 px-4 py-2 backdrop-blur-xl shadow-xl"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: hoveredMeta.accent,
                  boxShadow: `0 0 12px ${hoveredMeta.accent}`,
                }}
              />
              <span className="font-display text-xs font-semibold text-white sm:text-sm">
                {hoveredMeta.label}
              </span>
              <span className="hidden text-xs text-ink-muted sm:inline">
                · {hoveredMeta.subtitle}
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-full border border-white/[0.08] bg-[#050B1C]/65 px-3.5 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-ink-dim backdrop-blur-md"
            >
              {isMobile ? "Tap any orbiting 3D object" : "Hover or click any orbiting 3D object"}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
