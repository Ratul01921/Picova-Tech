"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const emptySubscribe = () => () => {};

function AuroraShaderPlane({ paused }: { paused: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorB: { value: new THREE.Color("#16D9E8") },
      uColorC: { value: new THREE.Color("#8B5CF6") },
      uColorD: { value: new THREE.Color("#FF8738") },
    }),
    []
  );

  useFrame((_, delta) => {
    if (!matRef.current || paused) return;
    matRef.current.uniforms.uTime.value += delta * 0.45;
  });

  return (
    <mesh scale={[16, 8, 1]} position={[0, 0, -2]}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 uColorB;
          uniform vec3 uColorC;
          uniform vec3 uColorD;
          varying vec2 vUv;

          void main() {
            vec2 uv = vUv;
            float wave1 = sin(uv.x * 3.8 + uTime * 0.8 + sin(uv.y * 2.5 - uTime * 0.4));
            float wave2 = cos(uv.x * 2.6 - uTime * 0.6 + uv.y * 3.2);
            float ribbon = smoothstep(0.05, 0.95, 1.0 - abs(uv.y - 0.52 - wave1 * 0.14 - wave2 * 0.08) * 2.3);
            float sideMask = smoothstep(0.0, 0.25, uv.x) * smoothstep(1.0, 0.75, uv.x);

            vec3 grad = mix(uColorB, uColorC, smoothstep(0.15, 0.78, uv.x + sin(uTime * 0.3) * 0.12));
            grad = mix(grad, uColorD, pow(max(0.0, uv.x - 0.45) * 1.5, 2.0) * 0.42);

            float alpha = ribbon * sideMask * 0.48;
            gl_FragColor = vec4(grad, alpha);
          }
        `}
      />
    </mesh>
  );
}

function AbstractForms({ paused }: { paused: boolean }) {
  const torusRef = useRef<THREE.Mesh>(null);
  const octRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (paused) return;
    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.16;
      torusRef.current.rotation.y += delta * 0.22;
    }
    if (octRef.current) {
      octRef.current.rotation.y -= delta * 0.18;
      octRef.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[-4, 2, 3]} intensity={14} color="#16D9E8" />
      <pointLight position={[4, -2, 3]} intensity={14} color="#8B5CF6" />

      <Float speed={1.2} floatIntensity={0.4} rotationIntensity={0.18}>
        <mesh ref={torusRef} position={[-3.05, 0.35, -0.6]}>
          <torusGeometry args={[0.62, 0.16, 20, 48]} />
          <meshPhysicalMaterial
            color="#16D9E8"
            emissive="#0A6678"
            emissiveIntensity={0.4}
            metalness={0.55}
            roughness={0.2}
            transparent
            opacity={0.4}
          />
        </mesh>
      </Float>

      <Float speed={1.0} floatIntensity={0.45} rotationIntensity={0.22}>
        <mesh ref={octRef} position={[3.05, -0.25, -0.4]}>
          <octahedronGeometry args={[0.68, 0]} />
          <meshPhysicalMaterial
            color="#8B5CF6"
            emissive="#4C1D95"
            emissiveIntensity={0.4}
            metalness={0.55}
            roughness={0.22}
            transparent
            opacity={0.38}
          />
        </mesh>
      </Float>
    </>
  );
}

export function CtaAuroraCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (!mounted || prefersReduced) {
    return (
      <div
        ref={ref}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_50%,rgba(22,217,232,0.14),transparent_55%),radial-gradient(ellipse_at_75%_50%,rgba(139,92,246,0.16),transparent_55%)]"
      />
    );
  }

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-90 [mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_78%,transparent_100%)]"
    >
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.35]}
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        <AuroraShaderPlane paused={!inView} />
        <AbstractForms paused={!inView} />
      </Canvas>
    </div>
  );
}
