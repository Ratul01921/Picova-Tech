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
import { createArcPoints, latLngToVector3 } from "@/lib/geo";

const GLOBE_RADIUS = 1.9;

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

  // Deep midnight ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, "#040A19");
  oceanGrad.addColorStop(0.5, "#07142C");
  oceanGrad.addColorStop(1, "#040A19");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  eCtx.fillStyle = "#000000";
  eCtx.fillRect(0, 0, width, height);

  // Subtle architectural lat/lng graticule grid
  ctx.strokeStyle = "rgba(37, 99, 235, 0.14)";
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

  // Real geographic landmass contours from world-atlas (TopoJSON)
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

  ctx.fillStyle = "#102850";
  ctx.strokeStyle = "rgba(22, 217, 232, 0.58)";
  ctx.lineWidth = Math.max(0.85, width / 1400);

  eCtx.strokeStyle = "rgba(22, 217, 232, 0.52)";
  eCtx.fillStyle = "rgba(18, 48, 98, 0.45)";
  eCtx.lineWidth = Math.max(0.8, width / 1500);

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

  // Highlight subtle cyan beacon aura around Bangladesh home base
  const [bdX, bdY] = project(90.3563, 23.685);
  const bdGlow = eCtx.createRadialGradient(bdX, bdY, 2, bdX, bdY, width * 0.045);
  bdGlow.addColorStop(0, "rgba(22, 217, 232, 0.95)");
  bdGlow.addColorStop(0.35, "rgba(37, 99, 235, 0.42)");
  bdGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
  eCtx.fillStyle = bdGlow;
  eCtx.beginPath();
  eCtx.arc(bdX, bdY, width * 0.045, 0, Math.PI * 2);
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
          varying vec3 vPositionNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vPositionNormal = normalize((modelViewMatrix * vec4(position, 1.0)).xyz);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 glowColor;
          uniform vec3 secondaryColor;
          varying vec3 vNormal;
          varying vec3 vPositionNormal;
          void main() {
            float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
            vec3 col = mix(secondaryColor, glowColor, clamp(vNormal.y * 0.5 + 0.5, 0.0, 1.0));
            gl_FragColor = vec4(col, intensity * 0.85);
          }
        `,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  return (
    <mesh scale={1.16}>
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
    () => createArcPoints(home.lat, home.lng, target.lat, target.lng, GLOBE_RADIUS + 0.02, 56),
    [home.lat, home.lng, target.lat, target.lng]
  );

  useFrame((state) => {
    if (!pulseRef.current || reducedMotion) return;
    const t = ((state.clock.elapsedTime * 0.24 + index * 0.19) % 1 + 1) % 1;
    const idx = Math.min(points.length - 1, Math.floor(t * (points.length - 1)));
    pulseRef.current.position.copy(points[idx]);
  });

  return (
    <group>
      <Line
        points={points}
        color={isSelected ? "#FFFFFF" : target.accent}
        lineWidth={isSelected ? 2.1 : 1.15}
        transparent
        opacity={isSelected ? 0.92 : 0.48}
      />
      {!reducedMotion ? (
        <mesh ref={pulseRef} position={points[0]}>
          <sphereGeometry args={[isSelected ? 0.042 : 0.028, 12, 12]} />
          <meshBasicMaterial color={isSelected ? "#FFFFFF" : target.accent} />
        </mesh>
      ) : null}
    </group>
  );
}

function MarketMarker({
  market,
  isSelected,
  onSelect,
  reducedMotion,
}: {
  market: MarketLocation;
  isSelected: boolean;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const position = useMemo(
    () => latLngToVector3(market.lat, market.lng, GLOBE_RADIUS + 0.03),
    [market.lat, market.lng]
  );

  const quaternion = useMemo(() => {
    const q = new THREE.Quaternion();
    const normal = position.clone().normalize();
    q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    return q;
  }, [position]);

  useFrame((state) => {
    if (!ringRef.current || reducedMotion) return;
    const phase = (state.clock.elapsedTime * (market.isHomeBase ? 1.4 : 1.0)) % 1;
    const s = 1 + phase * (isSelected ? 1.9 : 1.35);
    ringRef.current.scale.set(s, s, 1);
    const mat = ringRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = (1 - phase) * (market.isHomeBase || isSelected ? 0.85 : 0.55);
  });

  const coreRadius = market.isHomeBase ? 0.068 : isSelected ? 0.058 : 0.044;

  return (
    <group
      position={position}
      quaternion={quaternion}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(market.id);
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Invisible generous touch/click target */}
      <mesh>
        <sphereGeometry args={[0.14, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Core glowing pin dot */}
      <mesh>
        <sphereGeometry args={[coreRadius, 16, 16]} />
        <meshBasicMaterial color={isSelected ? "#FFFFFF" : market.accent} />
      </mesh>

      {/* Expanding ping ring */}
      <mesh ref={ringRef}>
        <ringGeometry args={[coreRadius * 1.15, coreRadius * 1.55, 28]} />
        <meshBasicMaterial
          color={market.accent}
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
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

  // When a market is selected, smoothly orient globe group so Bangladesh / chosen country faces camera (+Z)
  useEffect(() => {
    const chosen = marketLocations.find((m) => m.id === selectedId);
    if (!chosen) return;
    // Align selected market vector with camera direction (+Z)
    const desiredY = -((chosen.lng + 90) * Math.PI) / 180;
    const desiredX = THREE.MathUtils.clamp((chosen.lat * Math.PI) / 260, -0.42, 0.52);
    targetRotRef.current = { y: desiredY, x: desiredX };
  }, [selectedId]);

  useFrame((_, delta) => {
    if (!globeGroupRef.current) return;
    if (targetRotRef.current && !userInteractingRef.current) {
      const damp = Math.min(1, delta * 3.2);
      // Shortest angle interpolation
      let dy = targetRotRef.current.y - globeGroupRef.current.rotation.y;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;

      globeGroupRef.current.rotation.y += dy * damp;
      globeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        globeGroupRef.current.rotation.x,
        targetRotRef.current.x,
        damp
      );
      if (Math.abs(dy) < 0.01 && Math.abs(targetRotRef.current.x - globeGroupRef.current.rotation.x) < 0.01) {
        targetRotRef.current = null;
      }
    } else if (!reducedMotion && !userInteractingRef.current) {
      globeGroupRef.current.rotation.y += delta * 0.065;
    }
  });

  const segments = isMobile ? 40 : 64;

  return (
    <>
      <ambientLight intensity={0.75} color="#A6C2F2" />
      <directionalLight position={[5, 4, 5]} intensity={1.35} color="#FFFFFF" />
      <pointLight position={[-4, -2, -4]} intensity={6} color="#2563EB" />

      <group ref={globeGroupRef} rotation={[0.28, -3.14, 0]}>
        {/* Main Earth sphere */}
        <mesh>
          <sphereGeometry args={[GLOBE_RADIUS, segments, segments]} />
          <meshStandardMaterial
            map={textures.map}
            emissiveMap={textures.emissiveMap}
            emissive="#16D9E8"
            emissiveIntensity={0.62}
            roughness={0.72}
            metalness={0.22}
          />
        </mesh>

        {/* Subtle outer orbital equatorial accent ring */}
        <mesh rotation={[Math.PI * 0.5, 0, 0.2]}>
          <torusGeometry args={[GLOBE_RADIUS + 0.34, 0.005, 8, 120]} />
          <meshBasicMaterial color="#16D9E8" transparent opacity={0.22} />
        </mesh>

        {/* Connection arcs from Bangladesh to proposed target markets */}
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

        {/* Clickable geographic markers */}
        {marketLocations.map((market) => (
          <MarketMarker
            key={market.id}
            market={market}
            isSelected={selectedId === market.id}
            onSelect={onSelect}
            reducedMotion={reducedMotion}
          />
        ))}
      </group>

      {/* Atmospheric Fresnel halo */}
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
