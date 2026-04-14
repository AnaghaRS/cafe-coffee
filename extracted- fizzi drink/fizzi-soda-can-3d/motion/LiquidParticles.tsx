"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export type LiquidParticlesProps = {
  position: [number, number, number];
  color: string;
  active: boolean;
};

/**
 * Point-spray burst used next to landing cans when `active` (e.g. CTA “explode”).
 */
export function LiquidParticles({
  position,
  color,
  active,
}: LiquidParticlesProps) {
  const particlesRef = useRef<THREE.Points | null>(null);
  const particleCount = 200;
  const velocities = useRef<Float32Array | null>(null);

  useEffect(() => {
    if (!particlesRef.current) return;
    const geometry = particlesRef.current.geometry;
    const positions = new Float32Array(particleCount * 3);
    velocities.current = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = position[0];
      positions[i * 3 + 1] = position[1] + 3;
      positions[i * 3 + 2] = position[2];
      velocities.current[i * 3] = (Math.random() - 0.5) * 0.2;
      velocities.current[i * 3 + 1] = Math.random() * 0.3 + 0.2;
      velocities.current[i * 3 + 2] = (Math.random() - 0.5) * 0.2;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  }, [position]);

  useFrame(() => {
    if (!particlesRef.current || !velocities.current || !active) return;
    const positions = particlesRef.current.geometry.attributes.position
      .array as Float32Array;
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] += velocities.current[i * 3];
      positions[i * 3 + 1] += velocities.current[i * 3 + 1];
      positions[i * 3 + 2] += velocities.current[i * 3 + 2];
      velocities.current[i * 3 + 1] -= 0.005;
      if (positions[i * 3 + 1] < position[1] - 5) {
        positions[i * 3] = position[0];
        positions[i * 3 + 1] = position[1] + 3;
        positions[i * 3 + 2] = position[2];
        velocities.current[i * 3] = (Math.random() - 0.5) * 0.2;
        velocities.current[i * 3 + 1] = Math.random() * 0.3 + 0.2;
        velocities.current[i * 3 + 2] = (Math.random() - 0.5) * 0.2;
      }
    }
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  if (!active) return null;
  return (
    <points ref={particlesRef}>
      <bufferGeometry />
      <pointsMaterial
        size={0.2}
        color={color}
        transparent
        opacity={0.9}
        sizeAttenuation
      />
    </points>
  );
}
