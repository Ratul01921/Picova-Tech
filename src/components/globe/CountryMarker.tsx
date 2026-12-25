"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { CountryFlag } from "@/components/common/CountryFlag";
import type { MarketLocation } from "@/data/markets";
import { latLngToVector3 } from "@/lib/geo";
import { cn } from "@/lib/utils";

interface CountryMarkerProps {
  market: MarketLocation;
  radius: number;
  isSelected: boolean;
  labelAllowed: boolean;
  onSelect: (id: string) => void;
  onHoverChange?: (hovered: boolean) => void;
  reducedMotion: boolean;
}

export function CountryMarker({
  market,
  radius,
  isSelected,
  labelAllowed,
  onSelect,
  onHoverChange,
  reducedMotion,
}: CountryMarkerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [frontFacing, setFrontFacing] = useState(true);
  const { camera } = useThree();

  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const worldNormal = useMemo(() => new THREE.Vector3(), []);
  const camDir = useMemo(() => new THREE.Vector3(), []);

  const position = useMemo(
    () => latLngToVector3(market.lat, market.lng, radius + 0.03),
    [market.lat, market.lng, radius]
  );

  const quaternion = useMemo(() => {
    const q = new THREE.Quaternion();
    q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), position.clone().normalize());
    return q;
  }, [position]);

  const lastVisibleRef = useRef(true);

  useFrame((state) => {
    if (ringRef.current && !reducedMotion) {
      const phase = (state.clock.elapsedTime * (market.isHomeBase ? 1.35 : 0.95)) % 1;
      const s = 1 + phase * (isSelected || hovered ? 2.1 : 1.35);
      ringRef.current.scale.set(s, s, 1);
      const mat = ringRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - phase) * (market.isHomeBase || isSelected || hovered ? 0.9 : 0.52);
    }

    if (groupRef.current) {
      groupRef.current.getWorldPosition(worldPos);
      worldNormal.copy(worldPos).normalize();
      camDir.copy(camera.position).normalize();
      const visible = worldNormal.dot(camDir) > 0.14;
      if (visible !== lastVisibleRef.current) {
        lastVisibleRef.current = visible;
        setFrontFacing(visible);
      }
    }
  });

  const coreRadius = market.isHomeBase ? 0.072 : isSelected || hovered ? 0.062 : 0.046;
  const labelVisible = frontFacing && (labelAllowed || isSelected || hovered);

  return (
    <group
      ref={groupRef}
      position={position}
      quaternion={quaternion}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(market.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHoverChange?.(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        onHoverChange?.(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Generous hit target */}
      <mesh>
        <sphereGeometry args={[0.16, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Core beacon dot */}
      <mesh>
        <sphereGeometry args={[coreRadius, 16, 16]} />
        <meshBasicMaterial color={isSelected || hovered ? "#FFFFFF" : market.accent} />
      </mesh>

      {/* Expanding pulse ring */}
      <mesh ref={ringRef}>
        <ringGeometry args={[coreRadius * 1.15, coreRadius * 1.6, 28]} />
        <meshBasicMaterial
          color={market.accent}
          transparent
          opacity={0.75}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Always-mounted <Html> toggled via CSS opacity to avoid React 19 portal unmount races */}
      <Html
        center
        distanceFactor={8.4}
        zIndexRange={[10, 0]}
        style={{
          pointerEvents: labelVisible ? "auto" : "none",
          opacity: labelVisible ? 1 : 0,
          transition: "opacity 220ms ease",
          transform: "translate3d(0, -18px, 0)",
        }}
      >
        <button
          type="button"
          tabIndex={labelVisible ? 0 : -1}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(market.id);
          }}
          onMouseEnter={() => {
            setHovered(true);
            onHoverChange?.(true);
          }}
          onMouseLeave={() => {
            setHovered(false);
            onHoverChange?.(false);
          }}
          aria-label={`Inspect ${market.country}`}
          className={cn(
            "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-medium shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-200",
            isSelected
              ? "scale-105 border-cyan bg-[#08142B]/95 text-white ring-2 ring-cyan/30"
              : hovered
                ? "scale-105 border-white/40 bg-[#08142B]/92 text-white"
                : market.isHomeBase
                  ? "border-cyan/55 bg-[#050B1C]/88 text-cyan"
                  : "border-white/18 bg-[#050B1C]/82 text-ink-soft"
          )}
        >
          <CountryFlag code={market.code} size={13} />
          <span className="font-mono tracking-wide">{market.code}</span>
        </button>
      </Html>
    </group>
  );
}
