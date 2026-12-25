"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface HeroServiceNodeMeta {
  id: string;
  label: string;
  subtitle: string;
  slug: string;
  accent: string;
}

export const heroServiceNodes: HeroServiceNodeMeta[] = [
  {
    id: "web",
    label: "Shopify & eCommerce",
    subtitle: "Custom storefronts, Liquid sections & themes",
    slug: "web-development",
    accent: "#16D9E8",
  },
  {
    id: "mobile",
    label: "UI/UX & Mobile Apps",
    subtitle: "Responsive Android, iOS & interface systems",
    slug: "mobile-app-development",
    accent: "#3B82F6",
  },
  {
    id: "software",
    label: "Full-Stack Software",
    subtitle: "Custom dashboards, APIs & business systems",
    slug: "custom-software-development",
    accent: "#8B5CF6",
  },
  {
    id: "uiux",
    label: "WordPress & CMS",
    subtitle: "WooCommerce, Elementor & custom CMS builds",
    slug: "web-development",
    accent: "#A855F7",
  },
  {
    id: "ai",
    label: "AI & Automation",
    subtitle: "Smart workflows & intelligent integrations",
    slug: "ai-automation",
    accent: "#FF8738",
  },
  {
    id: "marketing",
    label: "Digital Marketing",
    subtitle: "Meta Ads, Google Ads, SEO & growth",
    slug: "digital-marketing",
    accent: "#00C9A7",
  },
];

function WebBrowserObject({ accent }: { accent: string }) {
  return (
    <group>
      {/* Glass browser shell */}
      <mesh>
        <boxGeometry args={[0.92, 0.64, 0.08]} />
        <meshPhysicalMaterial color="#0D1F3F" metalness={0.5} roughness={0.2} clearcoat={1} />
      </mesh>
      {/* Glowing frame rim */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[0.98, 0.7, 0.04]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.65} transparent opacity={0.4} />
      </mesh>
      {/* Top chrome bar */}
      <mesh position={[0, 0.22, 0.05]}>
        <boxGeometry args={[0.8, 0.09, 0.02]} />
        <meshStandardMaterial color="#18325E" roughness={0.3} />
      </mesh>
      {/* Traffic dots */}
      {[-0.31, -0.23, -0.15].map((x, i) => (
        <mesh key={x} position={[x, 0.22, 0.07]}>
          <sphereGeometry args={[0.024, 12, 12]} />
          <meshBasicMaterial color={i === 2 ? accent : "#94A3B8"} />
        </mesh>
      ))}
      {/* Content layout slabs */}
      <mesh position={[-0.16, -0.04, 0.055]}>
        <boxGeometry args={[0.42, 0.28, 0.03]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.45} roughness={0.25} />
      </mesh>
      <mesh position={[0.24, 0.03, 0.055]}>
        <boxGeometry args={[0.28, 0.12, 0.03]} />
        <meshStandardMaterial color="#2563EB" emissive="#2563EB" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0.24, -0.12, 0.055]}>
        <boxGeometry args={[0.28, 0.11, 0.03]} />
        <meshStandardMaterial color="#33548F" />
      </mesh>
    </group>
  );
}

function SmartphoneObject({ accent }: { accent: string }) {
  return (
    <group rotation={[0.08, -0.16, 0.12]}>
      {/* Metallic chassis */}
      <mesh>
        <boxGeometry args={[0.46, 0.84, 0.07]} />
        <meshPhysicalMaterial color="#112447" metalness={0.78} roughness={0.18} clearcoat={1} />
      </mesh>
      {/* Screen face */}
      <mesh position={[0, 0, 0.042]}>
        <boxGeometry args={[0.39, 0.74, 0.016]} />
        <meshStandardMaterial color="#07132A" emissive={accent} emissiveIntensity={0.18} roughness={0.15} />
      </mesh>
      {/* Dynamic island */}
      <mesh position={[0, 0.31, 0.056]}>
        <boxGeometry args={[0.13, 0.03, 0.01]} />
        <meshBasicMaterial color="#020612" />
      </mesh>
      {/* Hero app card */}
      <mesh position={[0, 0.11, 0.055]}>
        <boxGeometry args={[0.31, 0.22, 0.015]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.5} />
      </mesh>
      {/* Mini widget tiles */}
      <mesh position={[-0.082, -0.1, 0.055]}>
        <boxGeometry args={[0.14, 0.12, 0.015]} />
        <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0.082, -0.1, 0.055]}>
        <boxGeometry args={[0.14, 0.12, 0.015]} />
        <meshStandardMaterial color="#16D9E8" emissive="#16D9E8" emissiveIntensity={0.35} />
      </mesh>
      {/* Bottom CTA pill */}
      <mesh position={[0, -0.25, 0.055]}>
        <boxGeometry args={[0.26, 0.055, 0.015]} />
        <meshStandardMaterial color="#FFFFFF" emissive={accent} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function SoftwareModulesObject({ accent }: { accent: string }) {
  const nodes: [number, number, number][] = [
    [-0.22, 0.16, 0],
    [0.24, 0.1, 0.08],
    [-0.04, -0.22, -0.05],
  ];
  return (
    <group>
      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos} rotation={[0.2, 0.35 * idx, 0.1]}>
          <boxGeometry args={[0.28, 0.22, 0.22]} />
          <meshPhysicalMaterial
            color={idx === 0 ? accent : idx === 1 ? "#2563EB" : "#16D9E8"}
            emissive={idx === 0 ? accent : "#1D4ED8"}
            emissiveIntensity={0.32}
            metalness={0.55}
            roughness={0.2}
            clearcoat={1}
          />
        </mesh>
      ))}
      {/* Connecting rods */}
      <mesh position={[0.02, 0.13, 0.04]} rotation={[0, 0, Math.PI / 2 - 0.12]}>
        <cylinderGeometry args={[0.018, 0.018, 0.42, 10]} />
        <meshBasicMaterial color="#16D9E8" />
      </mesh>
      <mesh position={[-0.12, -0.04, -0.02]} rotation={[0, 0, 0.42]}>
        <cylinderGeometry args={[0.018, 0.018, 0.38, 10]} />
        <meshBasicMaterial color={accent} />
      </mesh>
      <mesh position={[0.1, -0.06, 0.01]} rotation={[0, 0, -0.68]}>
        <cylinderGeometry args={[0.018, 0.018, 0.38, 10]} />
        <meshBasicMaterial color="#A855F7" />
      </mesh>
    </group>
  );
}

function UiLayersObject({ accent }: { accent: string }) {
  return (
    <group rotation={[0.42, -0.52, 0.14]}>
      {[
        { z: -0.18, x: -0.07, y: -0.05, color: "#2563EB", opacity: 0.6 },
        { z: 0, x: 0, y: 0, color: accent, opacity: 0.78 },
        { z: 0.18, x: 0.07, y: 0.05, color: "#FF8738", opacity: 0.94 },
      ].map((layer, i) => (
        <mesh key={i} position={[layer.x, layer.y, layer.z]}>
          <boxGeometry args={[0.66, 0.44, 0.04]} />
          <meshPhysicalMaterial
            color={layer.color}
            emissive={layer.color}
            emissiveIntensity={0.32}
            transparent
            opacity={layer.opacity}
            metalness={0.3}
            roughness={0.14}
            clearcoat={1}
          />
        </mesh>
      ))}
    </group>
  );
}

function NeuralSphereObject({ accent }: { accent: string }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const satPositions = useMemo<[number, number, number][]>(
    () => [
      [0.44, 0.14, 0],
      [-0.38, 0.24, 0.12],
      [0.12, -0.4, 0.22],
      [-0.2, -0.22, -0.34],
    ],
    []
  );

  useFrame((_, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.45;
      outerRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <group>
      {/* Glowing intelligent core */}
      <mesh>
        <sphereGeometry args={[0.19, 24, 24]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive={accent}
          emissiveIntensity={1.25}
          roughness={0.15}
        />
      </mesh>
      {/* Wireframe neural shell */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[0.38, 1]} />
        <meshBasicMaterial color={accent} wireframe transparent opacity={0.78} />
      </mesh>
      {/* Satellite synapses */}
      {satPositions.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshBasicMaterial color={i % 2 === 0 ? "#16D9E8" : "#FF8738"} />
        </mesh>
      ))}
    </group>
  );
}

function GrowthChartObject({ accent }: { accent: string }) {
  const bars = [
    { x: -0.24, h: 0.22, color: "#1E4B8A" },
    { x: -0.08, h: 0.36, color: "#2563EB" },
    { x: 0.08, h: 0.5, color: "#16D9E8" },
    { x: 0.24, h: 0.68, color: accent },
  ];
  return (
    <group rotation={[0.12, -0.22, 0]}>
      {/* Sleek pedestal */}
      <mesh position={[0, -0.34, 0]}>
        <boxGeometry args={[0.78, 0.05, 0.26]} />
        <meshPhysicalMaterial color="#0D1E3D" metalness={0.7} roughness={0.22} />
      </mesh>
      {bars.map((bar) => (
        <mesh key={bar.x} position={[bar.x, -0.31 + bar.h / 2, 0]}>
          <boxGeometry args={[0.11, bar.h, 0.12]} />
          <meshPhysicalMaterial
            color={bar.color}
            emissive={bar.color}
            emissiveIntensity={0.35}
            metalness={0.45}
            roughness={0.18}
            clearcoat={1}
          />
        </mesh>
      ))}
    </group>
  );
}

interface FloatingServiceObjectsProps {
  hoveredId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (slug: string) => void;
  isMobile: boolean;
  reducedMotion: boolean;
}

export function FloatingServiceObjects({
  hoveredId,
  onHover,
  onSelect,
  isMobile,
  reducedMotion,
}: FloatingServiceObjectsProps) {
  const groupRefs = useRef<(THREE.Group | null)[]>([]);

  // Hand-composed asymmetrical orbital anchors surrounding the central P sculpture
  const configs = useMemo(
    () => [
      { id: "web", radiusX: 2.38, radiusY: 1.48, radiusZ: 0.9, angle: 2.55, speed: 0.14, scale: 0.88 },
      { id: "mobile", radiusX: 2.48, radiusY: 1.56, radiusZ: 0.85, angle: 0.42, speed: 0.12, scale: 0.92 },
      { id: "software", radiusX: 2.28, radiusY: 1.72, radiusZ: 0.95, angle: 4.1, speed: 0.11, scale: 0.9 },
      { id: "uiux", radiusX: 2.52, radiusY: 1.38, radiusZ: 0.9, angle: 5.55, speed: 0.13, scale: 0.86 },
      { id: "ai", radiusX: 2.15, radiusY: 1.85, radiusZ: 0.7, angle: 1.55, speed: 0.12, scale: 0.9 },
      { id: "marketing", radiusX: 2.18, radiusY: 1.82, radiusZ: 0.75, angle: 4.82, speed: 0.12, scale: 0.9 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    configs.forEach((cfg, idx) => {
      const grp = groupRefs.current[idx];
      if (!grp) return;

      const phase = reducedMotion ? cfg.angle : cfg.angle + t * cfg.speed * 0.35;
      const mobileMul = isMobile ? 0.82 : 1;
      const x = Math.cos(phase) * cfg.radiusX * mobileMul;
      const y = Math.sin(phase) * cfg.radiusY * mobileMul + (reducedMotion ? 0 : Math.sin(t * 0.9 + idx) * 0.12);
      const z = Math.sin(phase * 1.15) * cfg.radiusZ * mobileMul;

      grp.position.set(x, y, z);

      const isHovered = hoveredId === cfg.id;
      const targetScale = (isMobile ? cfg.scale * 0.72 : cfg.scale) * (isHovered ? 1.22 : 1);
      grp.scale.setScalar(THREE.MathUtils.lerp(grp.scale.x, targetScale, Math.min(1, delta * 8)));

      if (!reducedMotion) {
        grp.rotation.y = Math.sin(t * 0.45 + idx * 1.3) * 0.2;
        grp.rotation.x = Math.cos(t * 0.38 + idx) * 0.1;
      }
    });
  });

  const renderModel = (id: string, accent: string) => {
    switch (id) {
      case "web":
        return <WebBrowserObject accent={accent} />;
      case "mobile":
        return <SmartphoneObject accent={accent} />;
      case "software":
        return <SoftwareModulesObject accent={accent} />;
      case "uiux":
        return <UiLayersObject accent={accent} />;
      case "ai":
        return <NeuralSphereObject accent={accent} />;
      default:
        return <GrowthChartObject accent={accent} />;
    }
  };

  // On mobile, show the 4 signature objects cleanly to preserve clarity & FPS
  const activeIndices = isMobile ? [0, 1, 3, 4] : [0, 1, 2, 3, 4, 5];

  return (
    <>
      {activeIndices.map((idx) => {
        const meta = heroServiceNodes[idx];
        return (
          <group
            key={meta.id}
            ref={(el) => {
              groupRefs.current[idx] = el;
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              onHover(meta.id);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              onHover(null);
              document.body.style.cursor = "auto";
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(meta.slug);
            }}
          >
            {renderModel(meta.id, meta.accent)}
          </group>
        );
      })}
    </>
  );
}
