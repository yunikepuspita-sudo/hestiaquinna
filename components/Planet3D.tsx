"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";
import * as THREE from "three";

// A real, draggable 3D scene — the interactive sky the visitor can rotate,
// zoom, and explore. Lazy-loaded (ssr:false) so it never blocks first paint.

function Globe() {
  const mesh = useRef<THREE.Mesh>(null);
  const clouds = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.12;
    if (clouds.current) clouds.current.rotation.y += delta * 0.16;
  });

  return (
    <group>
      {/* planet body */}
      <mesh ref={mesh}>
        <sphereGeometry args={[1.6, 64, 64]} />
        <meshStandardMaterial
          color="#1f6fd6"
          emissive="#0a3a7a"
          emissiveIntensity={0.35}
          roughness={0.55}
          metalness={0.15}
        />
      </mesh>
      {/* wireframe cloud shell */}
      <mesh ref={clouds} scale={1.04}>
        <sphereGeometry args={[1.6, 24, 24]} />
        <meshBasicMaterial color="#4cc9f0" wireframe transparent opacity={0.12} />
      </mesh>
      {/* glowing atmosphere */}
      <mesh scale={1.14}>
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshBasicMaterial color="#4cc9f0" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
      {/* tilted ring */}
      <mesh rotation={[Math.PI / 2.3, 0.4, 0]}>
        <torusGeometry args={[2.6, 0.02, 16, 120]} />
        <meshBasicMaterial color="#7b2ff7" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function Orbiter() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.6;
    if (ref.current) {
      ref.current.position.set(Math.cos(t) * 2.6, Math.sin(t) * 0.6, Math.sin(t) * 2.6);
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.09, 16, 16]} />
      <meshStandardMaterial color="#f72585" emissive="#f72585" emissiveIntensity={1.4} />
    </mesh>
  );
}

export default function Planet3D() {
  return (
    <Canvas
      camera={{ position: [0, 1.2, 6], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      aria-label="Interactive 3D planet — drag to rotate, scroll to zoom"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 3, 5]} intensity={1.6} color="#ffffff" />
      <pointLight position={[-5, -2, -3]} intensity={0.6} color="#7b2ff7" />

      <Stars radius={40} depth={50} count={2500} factor={4} saturation={0} fade speed={0.6} />

      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
        <Globe />
      </Float>
      <Orbiter />

      <OrbitControls
        enablePan={false}
        enableZoom
        minDistance={3.5}
        maxDistance={9}
        autoRotate
        autoRotateSpeed={0.4}
      />
    </Canvas>
  );
}
