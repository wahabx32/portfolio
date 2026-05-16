'use client';

import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function HeroScene() {
  const pointsRef = useRef<THREE.Points>(null);
  const { mouse } = useThree();

  // Generate random points for particle system (reduced count for performance)
  const POINT_COUNT = 1200;
  const particlesPosition = new Float32Array(POINT_COUNT * 3);
  for (let i = 0; i < POINT_COUNT * 3; i += 3) {
    particlesPosition[i] = (Math.random() - 0.5) * 40;
    particlesPosition[i + 1] = (Math.random() - 0.5) * 40;
    particlesPosition[i + 2] = (Math.random() - 0.5) * 40;
  }

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += 0.00002;
      pointsRef.current.rotation.y += 0.00004;

      // Mouse interaction
      pointsRef.current.rotation.x +=
        (mouse.y * 0.5 - pointsRef.current.rotation.x) * 0.05;
      pointsRef.current.rotation.y +=
        (mouse.x * 0.5 - pointsRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <>
      {/* Ambient Light */}
      <ambientLight intensity={0.5} />

      {/* Point Lights for glow effect */}
      <pointLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#8b5cf6" />

      {/* Particle System */}
      <Points ref={pointsRef} positions={particlesPosition} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color="#3b82f6"
          size={0.08}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.45}
        />
      </Points>

      {/* Additional floating geometries */}
      <mesh position={[-3, 2, -2]} scale={0.8}>
        <icosahedronGeometry args={[0.7, 2]} />
        <meshPhongMaterial
          color="#8b5cf6"
          transparent
          opacity={0.18}
          emissive="#8b5cf6"
          emissiveIntensity={0.12}
        />
      </mesh>

      <mesh position={[3, -2, -2]} scale={0.9} rotation={[0.5, 0.5, 0.5]}>
        <torusKnotGeometry args={[0.6, 0.25, 100, 16]} />
        <meshPhongMaterial
          color="#3b82f6"
          transparent
          opacity={0.14}
          emissive="#3b82f6"
          emissiveIntensity={0.12}
        />
      </mesh>

      <mesh position={[0, -3, -3]} scale={0.7} rotation={[0.2, 0.3, 0.1]}>
        <octahedronGeometry args={[0.6, 1]} />
        <meshPhongMaterial
          color="#06b6d4"
          transparent
          opacity={0.16}
          emissive="#06b6d4"
          emissiveIntensity={0.12}
        />
      </mesh>
    </>
  );
}
