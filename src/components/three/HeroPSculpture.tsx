"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/**
 * Builds a strictly CCW THREE.Shape from sampled points, filtering near-duplicate
 * vertices so ExtrudeGeometry bevel miter normals never pinch or produce notches.
 */
function shapeFromCleanPoints(points: THREE.Vector2[]): THREE.Shape {
  const cleaned: THREE.Vector2[] = [];
  for (const pt of points) {
    const prev = cleaned[cleaned.length - 1];
    if (!prev || prev.distanceTo(pt) > 0.004) {
      cleaned.push(pt);
    }
  }
  if (cleaned.length > 2 && cleaned[0].distanceTo(cleaned[cleaned.length - 1]) < 0.004) {
    cleaned.pop();
  }
  const shape = new THREE.Shape();
  shape.moveTo(cleaned[0].x, cleaned[0].y);
  for (let i = 1; i < cleaned.length; i++) {
    shape.lineTo(cleaned[i].x, cleaned[i].y);
  }
  shape.closePath();
  return shape;
}

function sampleArc(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  steps: number
): THREE.Vector2[] {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = startAngle + ((endAngle - startAngle) * i) / steps;
    pts.push(new THREE.Vector2(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius));
  }
  return pts;
}

/**
 * Clean rounded rectangle with uniform deduplicated arc vertices.
 */
function createRoundedRectShape(x: number, y: number, w: number, h: number, r: number): THREE.Shape {
  const steps = 12;
  const pts = [
    ...sampleArc(x + w - r, y + r, r, -Math.PI / 2, 0, steps),
    ...sampleArc(x + w - r, y + h - r, r, 0, Math.PI / 2, steps),
    ...sampleArc(x + r, y + h - r, r, Math.PI / 2, Math.PI, steps),
    ...sampleArc(x + r, y + r, r, Math.PI, (Math.PI * 3) / 2, steps),
  ];
  return shapeFromCleanPoints(pts);
}

/**
 * Clean top-right quarter-circle matching the official Picova Tech P logo.
 * Pure CCW polygon with smooth corner fillets — zero bevel pinch seams.
 */
function createTopRightArcShape(x: number, y: number, size: number, r: number): THREE.Shape {
  const fillet = Math.max(0.06, r * 0.72);
  const rimAngle = Math.asin(Math.min(0.88, fillet / size));
  const pts = [
    // Bottom-left 90deg corner (from left edge -> bottom edge)
    ...sampleArc(x + fillet, y + fillet, fillet, Math.PI, (Math.PI * 3) / 2, 10),
    // Bottom flat edge right to outer rim arc
    new THREE.Vector2(x + size - fillet * 0.65, y),
    // Outer sweeping quarter-circle arc (bottom-right -> top-left)
    ...sampleArc(x, y, size, rimAngle * 0.35, Math.PI / 2 - rimAngle * 0.35, 32),
    // Top-left 90deg corner back onto left edge
    ...sampleArc(x + fillet, y + size - fillet, fillet, Math.PI / 2, Math.PI, 10),
  ];
  return shapeFromCleanPoints(pts);
}

/**
 * Clean bottom-right quarter-circle matching the lower bowl of the P logo.
 * Pure CCW polygon — zero top-left protruding lip or bevel notches.
 */
function createBottomRightArcShape(x: number, y: number, size: number, r: number): THREE.Shape {
  const top = y + size;
  const fillet = Math.max(0.06, r * 0.72);
  const rimAngle = Math.asin(Math.min(0.88, fillet / size));
  const pts = [
    // Top-left 90deg corner (curving cleanly from top edge down onto left vertical edge)
    ...sampleArc(x + fillet, top - fillet, fillet, Math.PI / 2, Math.PI, 10),
    // Bottom-left corner curving cleanly onto outer bottom rim
    ...sampleArc(x + fillet, y + fillet, fillet, Math.PI, (Math.PI * 3) / 2, 10),
    // Smooth outer quarter-circle sweeping cleanly upward to top-right
    ...sampleArc(x, top, size, -(Math.PI / 2 - rimAngle * 0.35), -rimAngle * 0.35, 32),
    // Top flat edge back cleanly toward top-left fillet
    new THREE.Vector2(x + size - fillet * 0.65, top),
  ];
  return shapeFromCleanPoints(pts);
}

interface PieceProps {
  geometry: THREE.BufferGeometry;
  color: string;
  emissive: string;
  position: [number, number, number];
  floatOffset: number;
}

function SculpturePiece({
  geometry,
  color,
  emissive,
  position,
  floatOffset,
}: PieceProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime + floatOffset;
    groupRef.current.position.z = position[2] + Math.sin(t * 0.85) * 0.065;
    groupRef.current.position.y = position[1] + Math.cos(t * 0.65) * 0.04;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Single clean high-craft beveled anodized metallic + clearcoat body */}
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.22}
          metalness={0.48}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.07}
          reflectivity={0.96}
          envMapIntensity={1.55}
        />
      </mesh>
    </group>
  );
}

function AmbientParticles({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#16D9E8"),
      new THREE.Color("#2563EB"),
      new THREE.Color("#8B5CF6"),
      new THREE.Color("#FF8738"),
    ];
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = i * 2.3999632;
      const radius = 2.65 + ((i * 37) % 100) / 30;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] =
        Math.sin(t * Math.PI * 6) * 2.6 + (((i * 19) % 100) / 100 - 0.5) * 1.2;
      pos[i * 3 + 2] = Math.sin(angle) * (radius * 0.62) - 1.2;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.035;
    pointsRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.08) * 0.035;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        vertexColors
        transparent
        opacity={0.68}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function HeroPSculpture({
  isMobile = false,
  reducedMotion = false,
}: {
  isMobile?: boolean;
  reducedMotion?: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const extrudeSettings = useMemo<THREE.ExtrudeGeometryOptions>(
    () => ({
      depth: 0.44,
      bevelEnabled: true,
      bevelSegments: isMobile ? 5 : 8,
      steps: 1,
      bevelSize: 0.048,
      bevelThickness: 0.072,
      curveSegments: 1,
    }),
    [isMobile]
  );

  const geometries = useMemo(() => {
    const topLeft = new THREE.ExtrudeGeometry(
      createRoundedRectShape(-1.12, 0.14, 0.96, 0.96, 0.16),
      extrudeSettings
    );
    const topRight = new THREE.ExtrudeGeometry(
      createTopRightArcShape(0.14, 0.14, 1.0, 0.13),
      extrudeSettings
    );
    const bottomLeft = new THREE.ExtrudeGeometry(
      createRoundedRectShape(-1.12, -1.42, 0.96, 1.32, 0.16),
      extrudeSettings
    );
    const bottomRight = new THREE.ExtrudeGeometry(
      createBottomRightArcShape(0.14, -1.08, 1.0, 0.13),
      extrudeSettings
    );

    [topLeft, topRight, bottomLeft, bottomRight].forEach((g) => {
      g.computeVertexNormals();
    });

    return { topLeft, topRight, bottomLeft, bottomRight };
  }, [extrudeSettings]);

  useEffect(() => {
    return () => {
      geometries.topLeft.dispose();
      geometries.topRight.dispose();
      geometries.bottomLeft.dispose();
      geometries.bottomRight.dispose();
    };
  }, [geometries]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const t = state.clock.elapsedTime;
    const targetRotY = reducedMotion
      ? -0.22
      : -0.18 + Math.sin(t * 0.35) * 0.14 + pointer.x * 0.32;
    const targetRotX = reducedMotion
      ? 0.08
      : 0.06 + Math.cos(t * 0.28) * 0.055 - pointer.y * 0.2;

    const damp = Math.min(1, delta * 3.8);
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetRotY,
      damp
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      targetRotX,
      damp
    );

    if (!reducedMotion && ringARef.current && ringBRef.current) {
      ringARef.current.rotation.z = t * 0.14;
      ringBRef.current.rotation.z = -t * 0.1;
    }
  });

  const scale = isMobile ? 0.88 : 1.08;

  return (
    <>
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[4, 5, 4]}
          scale={[8, 4, 1]}
          color="#16D9E8"
        />
        <Lightformer
          form="rect"
          intensity={2.1}
          position={[-5, 3, 3]}
          scale={[6, 5, 1]}
          color="#8B5CF6"
        />
        <Lightformer
          form="ring"
          intensity={1.9}
          position={[3, -3, 2]}
          scale={6}
          color="#FF8738"
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          position={[0, 4, -5]}
          scale={[10, 4, 1]}
          color="#2563EB"
        />
      </Environment>

      <ambientLight intensity={0.38} color="#B8CCF5" />
      <directionalLight position={[5, 6, 6]} intensity={1.9} color="#FFFFFF" />
      <pointLight position={[-4.2, 2.5, 3.2]} intensity={18} distance={14} color="#16D9E8" />
      <pointLight position={[4.0, 2.2, 2.8]} intensity={16} distance={14} color="#FF8738" />
      <pointLight position={[-2.5, -3.2, 2.2]} intensity={16} distance={14} color="#8B5CF6" />
      <pointLight position={[3.2, -2.6, 2.0]} intensity={14} distance={12} color="#2563EB" />

      <group ref={rootRef} scale={scale} position={[0, 0.08, 0]}>
        <Float
          speed={reducedMotion ? 0 : 1.5}
          rotationIntensity={reducedMotion ? 0 : 0.12}
          floatIntensity={reducedMotion ? 0 : 0.3}
        >
          <SculpturePiece
            geometry={geometries.topLeft}
            color="#0FD1C8"
            emissive="#0B7A8C"
            position={[-0.02, 0.02, 0.12]}
            floatOffset={0}
          />
          <SculpturePiece
            geometry={geometries.topRight}
            color="#FF783D"
            emissive="#B83B1D"
            position={[0.04, 0.04, -0.05]}
            floatOffset={1.6}
          />
          <SculpturePiece
            geometry={geometries.bottomLeft}
            color="#7345F6"
            emissive="#4521B8"
            position={[-0.02, -0.02, -0.12]}
            floatOffset={3.1}
          />
          <SculpturePiece
            geometry={geometries.bottomRight}
            color="#1E78FF"
            emissive="#103FA8"
            position={[0.05, -0.02, 0.06]}
            floatOffset={4.4}
          />
        </Float>

        <mesh ref={ringARef} rotation={[Math.PI * 0.38, 0.25, 0]} position={[0, -0.12, -0.3]}>
          <torusGeometry args={[2.18, 0.011, 16, 128]} />
          <meshStandardMaterial
            color="#16D9E8"
            emissive="#16D9E8"
            emissiveIntensity={0.6}
            transparent
            opacity={0.42}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[Math.PI * 0.56, -0.45, 0]} position={[0, -0.12, -0.4]}>
          <torusGeometry args={[2.56, 0.008, 16, 128]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={0.48}
            transparent
            opacity={0.28}
            roughness={0.25}
            metalness={0.8}
          />
        </mesh>
      </group>

      {!reducedMotion ? <AmbientParticles count={isMobile ? 42 : 96} /> : null}
    </>
  );
}
