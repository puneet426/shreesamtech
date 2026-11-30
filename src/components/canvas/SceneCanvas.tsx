"use client";

import { Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

interface SceneCanvasProps {
  compact: boolean;
  onSelectPillar?: (index: number) => void;
  activePillar?: number;
}

function ArchitecturalRig({
  compact,
  onSelectPillar,
  activePillar = 0,
}: SceneCanvasProps) {
  const clusterRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const pointerTarget = useRef({ x: 0, y: 0 });

  const particlePositions = useMemo(() => {
    const count = compact ? 18 : 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 2.05 + ((i * 37) % 10) * 0.08;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (((i * 19) % 14) - 7) * 0.16;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return positions;
  }, [compact]);

  const segments = compact ? 2 : 4;

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const cluster = clusterRef.current;
    const orbit = orbitRef.current;
    if (!cluster) return;

    pointerTarget.current.x = state.pointer.x * 0.32;
    pointerTarget.current.y = state.pointer.y * 0.22;

    cluster.rotation.y = THREE.MathUtils.lerp(
      cluster.rotation.y,
      -0.42 + activePillar * 0.28 + pointerTarget.current.x,
      1 - Math.exp(-3.5 * dt)
    );
    cluster.rotation.x = THREE.MathUtils.lerp(
      cluster.rotation.x,
      0.24 - pointerTarget.current.y,
      1 - Math.exp(-3.5 * dt)
    );

    if (orbit) {
      orbit.rotation.y += dt * 0.22;
    }
  });

  return (
    <>
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#6dc4ff"
          position={[4, 5, 3]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#ffe3b3"
          position={[-4, 3, -2]}
          scale={[5, 3, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.3}
          color="#1c56f1"
          position={[0, -4, 2]}
          scale={5}
          target={[0, 0, 0]}
        />
      </Environment>

      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 4]} intensity={1.35} color="#fff7eb" />
      <directionalLight position={[-4, 2, -3]} intensity={0.75} color="#5ab4fc" />

      <group ref={clusterRef} position={[0, -0.1, 0]}>
        {/* Blueprint base plinth */}
        <RoundedBox
          args={[3.1, 0.22, 2.5]}
          radius={0.07}
          smoothness={segments}
          position={[0, -1.05, 0]}
          onClick={() => onSelectPillar?.(0)}
        >
          <meshStandardMaterial color="#0e2258" roughness={0.45} metalness={0.35} />
        </RoundedBox>

        {/* Cream drafting grid slab */}
        <mesh position={[0, -0.92, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.85, 2.25, compact ? 4 : 8, compact ? 4 : 8]} />
          <meshBasicMaterial color="#5ab4fc" wireframe transparent opacity={0.28} />
        </mesh>

        {/* Primary isometric cobalt tower */}
        <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.18}>
          <RoundedBox
            args={[1.15, 1.55, 1.05]}
            radius={0.09}
            smoothness={segments}
            position={[-0.36, -0.16, 0.08]}
            onClick={() => onSelectPillar?.(1)}
          >
            <meshPhysicalMaterial
              color="#1c56f1"
              roughness={0.28}
              metalness={0.18}
              clearcoat={0.6}
              clearcoatRoughness={0.22}
            />
          </RoundedBox>

          {/* Upper sky penthouse volume */}
          <RoundedBox
            args={[0.76, 0.62, 0.72]}
            radius={0.08}
            smoothness={segments}
            position={[-0.22, 0.88, 0.14]}
            onClick={() => onSelectPillar?.(2)}
          >
            <meshPhysicalMaterial
              color="#5ab4fc"
              roughness={0.24}
              metalness={0.12}
              clearcoat={0.7}
            />
          </RoundedBox>

          {/* Brass balcony slab */}
          <RoundedBox
            args={[0.64, 0.12, 0.56]}
            radius={0.04}
            smoothness={2}
            position={[-0.82, 0.16, 0.34]}
            onClick={() => onSelectPillar?.(3)}
          >
            <meshStandardMaterial color="#f5a623" roughness={0.32} metalness={0.45} />
          </RoundedBox>

          {/* Cream UI showcase wing */}
          <RoundedBox
            args={[0.92, 0.96, 0.78]}
            radius={0.08}
            smoothness={segments}
            position={[0.68, -0.44, -0.14]}
            onClick={() => onSelectPillar?.(4)}
          >
            <meshStandardMaterial color="#fff7eb" roughness={0.55} metalness={0.08} />
          </RoundedBox>
        </Float>

        {/* Orbiting coral node & blueprint ring */}
        <group ref={orbitRef}>
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.32, 0]}>
            <torusGeometry args={[1.65, 0.015, 8, compact ? 36 : 72]} />
            <meshBasicMaterial color="#6dc4ff" transparent opacity={0.42} />
          </mesh>
          <mesh position={[1.65, 0.32, 0]}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color="#ff7262" roughness={0.3} metalness={0.2} />
          </mesh>
        </group>

        {/* Ambient point field */}
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.045} color="#8ed4ff" transparent opacity={0.75} sizeAttenuation />
        </points>
      </group>
    </>
  );
}

export default function SceneCanvas(props: SceneCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0.2, 0.75, 4.6], fov: 36, near: 0.1, far: 40 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      className="h-full w-full"
    >
      <Suspense fallback={null}>
        <ArchitecturalRig {...props} />
      </Suspense>
    </Canvas>
  );
}
