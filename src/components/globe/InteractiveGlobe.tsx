"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection } from "geojson";
import worldAtlas from "world-atlas/countries-110m.json";
import { marketLocations, type MarketLocation } from "@/data/markets";
import { CountryMarker } from "@/components/globe/CountryMarker";
import { createArcPoints } from "@/lib/geo";

const GLOBE_RADIUS = 2.08;

function buildEarthTextures(resolution: number): {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
} {
  const width = resolution;
  const height = resolution / 2;

  const albedoCanvas = document.createElement("canvas");
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const ctx = albedoCanvas.getContext("2d")!;

  const emissiveCanvas = document.createElement("canvas");
  emissiveCanvas.width = width;
  emissiveCanvas.height = height;
  const eCtx = emissiveCanvas.getContext("2d")!;

  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, "#030816");
  oceanGrad.addColorStop(0.5, "#07142C");
  oceanGrad.addColorStop(1, "#030816");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  eCtx.fillStyle = "#000000";
  eCtx.fillRect(0, 0, width, height);

  // Subtle architectural graticule
  ctx.strokeStyle = "rgba(37, 99, 235, 0.16)";
  ctx.lineWidth = Math.max(0.7, width / 1800);
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  for (let lng = -180; lng <= 180; lng += 15) {
    const x = ((lng + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  const topology = worldAtlas as unknown as Topology<{
    countries: GeometryCollection;
  }>;
  const countries = feature(
    topology,
    topology.objects.countries
  ) as unknown as FeatureCollection;

  const project = (lng: number, lat: number): [number, number] => [
    ((lng + 180) / 360) * width,
    ((90 - lat) / 180) * height,
  ];

  const drawRing = (ring: number[][], targetCtx: CanvasRenderingContext2D) => {
    if (ring.length === 0) return;
    const [sx, sy] = project(ring[0][0], ring[0][1]);
    targetCtx.moveTo(sx, sy);
    for (let i = 1; i < ring.length; i++) {
      const prevLng = ring[i - 1][0];
      const currLng = ring[i][0];
      const [px, py] = project(currLng, ring[i][1]);
      if (Math.abs(currLng - prevLng) > 180) {
        targetCtx.moveTo(px, py);
      } else {
        targetCtx.lineTo(px, py);
      }
    }
    targetCtx.closePath();
  };

  ctx.fillStyle = "#122E5B";
  ctx.strokeStyle = "rgba(22, 217, 232, 0.72)";
  ctx.lineWidth = Math.max(0.95, width / 1300);

  eCtx.fillStyle = "rgba(20, 56, 118, 0.52)";
  eCtx.strokeStyle = "rgba(22, 217, 232, 0.65)";
  eCtx.lineWidth = Math.max(0.9, width / 1400);

  for (const feat of countries.features) {
    const geom = feat.geometry;
    if (!geom) continue;
    ctx.beginPath();
    eCtx.beginPath();

    if (geom.type === "Polygon") {
      for (const ring of geom.coordinates) {
        drawRing(ring, ctx);
        drawRing(ring, eCtx);
      }
    } else if (geom.type === "MultiPolygon") {
      for (const poly of geom.coordinates) {
        for (const ring of poly) {
          drawRing(ring, ctx);
          drawRing(ring, eCtx);
        }
      }
    }
    ctx.fill();
    ctx.stroke();
    eCtx.fill();
    eCtx.stroke();
  }

  // Luminous cyan beacon glow on Bangladesh home base
  const [bdX, bdY] = project(90.3563, 23.685);
  const bdGlow = eCtx.createRadialGradient(bdX, bdY, 2, bdX, bdY, width * 0.055);
  bdGlow.addColorStop(0, "rgba(22, 217, 232, 1)");
  bdGlow.addColorStop(0.35, "rgba(37, 99, 235, 0.5)");
  bdGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
  eCtx.fillStyle = bdGlow;
  eCtx.beginPath();
  eCtx.arc(bdX, bdY, width * 0.055, 0, Math.PI * 2);
  eCtx.fill();

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const emissiveMap = new THREE.CanvasTexture(emissiveCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;

  return { map, emissiveMap };
}

function AtmosphereGlow() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          glowColor: { value: new THREE.Color("#16D9E8") },
          secondaryColor: { value: new THREE.Color("#2563EB") },
        },
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 glowColor;
          uniform vec3 secondaryColor;
          varying vec3 vNormal;
          void main() {
            float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
            vec3 col = mix(secondaryColor, glowColor, clamp(vNormal.y * 0.5 + 0.5, 0.0, 1.0));
            gl_FragColor = vec4(col, intensity * 0.92);
          }
        `,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  return (
    <mesh scale={1.12}>
      <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function AnimatedArc({
  target,
  home,
  isSelected,
  index,
  reducedMotion,
}: {
  target: MarketLocation;
  home: MarketLocation;
  isSelected: boolean;
  index: number;
  reducedMotion: boolean;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const points = useMemo(
    () => createArcPoints(home.lat, home.lng, target.lat, target.lng, GLOBE_RADIUS + 0.025, 60),
    [home.lat, home.lng, target.lat, target.lng]
  );

  useFrame((state) => {
    if (!pulseRef.current || reducedMotion) return;
    const t = ((state.clock.elapsedTime * 0.22 + index * 0.19) % 1 + 1) % 1;
    const idx = Math.min(points.length - 1, Math.floor(t * (points.length - 1)));
    pulseRef.current.position.copy(points[idx]);
  });

  return (
    <group>
      <Line
        points={points}
        color={isSelected ? "#FFFFFF" : target.accent}
        lineWidth={isSelected ? 2.4 : 1.25}
        transparent
        opacity={isSelected ? 0.95 : 0.52}
      />
      {!reducedMotion ? (
        <mesh ref={pulseRef} position={points[0]}>
          <sphereGeometry args={[isSelected ? 0.048 : 0.03, 12, 12]} />
          <meshBasicMaterial color={isSelected ? "#FFFFFF" : target.accent} />
        </mesh>
      ) : null}
    </group>
  );
}

interface InteractiveGlobeProps {
  selectedId: string;
  onSelect: (id: string) => void;
  isMobile?: boolean;
  reducedMotion?: boolean;
}

export function InteractiveGlobe({
  selectedId,
  onSelect,
  isMobile = false,
  reducedMotion = false,
}: InteractiveGlobeProps) {
  const globeGroupRef = useRef<THREE.Group>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const targetRotRef = useRef<{ y: number; x: number } | null>(null);
  const userInteractingRef = useRef(false);

  const textures = useMemo(
    () => buildEarthTextures(isMobile ? 1024 : 2048),
    [isMobile]
  );

  useEffect(() => {
    return () => {
      textures.map.dispose();
      textures.emissiveMap.dispose();
    };
  }, [textures]);

  const homeBase = marketLocations.find((m) => m.isHomeBase)!;

  useEffect(() => {
    const chosen = marketLocations.find((m) => m.id === selectedId);
    if (!chosen) return;
    const desiredY = -((chosen.lng + 90) * Math.PI) / 180;
    const desiredX = THREE.MathUtils.clamp((chosen.lat * Math.PI) / 260, -0.4, 0.5);
    targetRotRef.current = { y: desiredY, x: desiredX };
  }, [selectedId]);

  useFrame((_, delta) => {
    if (!globeGroupRef.current) return;
    if (targetRotRef.current && !userInteractingRef.current) {
      const damp = Math.min(1, delta * 3.2);
      let dy = targetRotRef.current.y - globeGroupRef.current.rotation.y;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;

      globeGroupRef.current.rotation.y += dy * damp;
      globeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        globeGroupRef.current.rotation.x,
        targetRotRef.current.x,
        damp
      );
      if (
        Math.abs(dy) < 0.008 &&
        Math.abs(targetRotRef.current.x - globeGroupRef.current.rotation.x) < 0.008
      ) {
        targetRotRef.current = null;
      }
    } else if (!reducedMotion && !userInteractingRef.current) {
      globeGroupRef.current.rotation.y += delta * 0.055;
    }
  });

  const segments = isMobile ? 42 : 64;

  return (
    <>
      <ambientLight intensity={0.82} color="#A6C2F2" />
      <directionalLight position={[5, 4, 5]} intensity={1.4} color="#FFFFFF" />
      <pointLight position={[-4, -2, -4]} intensity={7} color="#2563EB" />

      <group ref={globeGroupRef} rotation={[0.28, -3.14, 0]}>
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS, segments, segments]} />
          <meshStandardMaterial
            map={textures.map}
            emissiveMap={textures.emissiveMap}
            emissive="#16D9E8"
            emissiveIntensity={0.78}
            roughness={0.68}
            metalness={0.22}
          />
        </mesh>

        {/* Orbital equatorial & tilted subtle rings framed cleanly inside camera bounds */}
        <mesh rotation={[Math.PI * 0.5, 0, 0.22]}>
          <torusGeometry args={[GLOBE_RADIUS + 0.22, 0.006, 8, 128]} />
          <meshBasicMaterial color="#16D9E8" transparent opacity={0.26} />
        </mesh>
        <mesh rotation={[Math.PI * 0.42, 0.4, -0.18]}>
          <torusGeometry args={[GLOBE_RADIUS + 0.34, 0.004, 8, 128]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.18} />
        </mesh>

        {/* Animated geodesic arcs */}
        {marketLocations
          .filter((m) => !m.isHomeBase)
          .map((target, idx) => (
            <AnimatedArc
              key={target.id}
              home={homeBase}
              target={target}
              index={idx}
              isSelected={selectedId === target.id}
              reducedMotion={reducedMotion}
            />
          ))}

        {/* Interactive Country Markers with SVG Flag Badges */}
        {marketLocations.map((market) => (
          <CountryMarker
            key={market.id}
            market={market}
            radius={GLOBE_RADIUS}
            isSelected={selectedId === market.id}
            onSelect={onSelect}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
        ))}
      </group>

      <AtmosphereGlow />

      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.55}
        dampingFactor={0.07}
        enableDamping
        onStart={() => {
          userInteractingRef.current = true;
          targetRotRef.current = null;
        }}
        onEnd={() => {
          userInteractingRef.current = false;
        }}
      />
    </>
  );
}
