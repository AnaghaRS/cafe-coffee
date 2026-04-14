"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

import { SodaCan, type SodaCanProps } from "../components/SodaCan";

export type InteractiveContactCanProps = {
  mousePosition: { x: number; y: number };
  flavor?: SodaCanProps["flavor"];
  scale?: number;
};

/**
 * Soda can that follows pointer-derived `mousePosition` (normalized ~ -0.5..0.5)
 * with smooth lerp — from Contact Us slice.
 */
export function InteractiveContactCan({
  mousePosition,
  flavor = "lemonLime",
  scale = 3,
}: InteractiveContactCanProps) {
  const canRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!canRef.current) return;

    canRef.current.rotation.y += 0.25;

    const baseTilt = 0;
    const targetY = mousePosition.x * 0.6;
    const targetX = -mousePosition.y * 0.4 + baseTilt;

    canRef.current.rotation.y += (targetY - canRef.current.rotation.y) * 0.08;
    canRef.current.rotation.x += (targetX - canRef.current.rotation.x) * 0.08;

    canRef.current.position.x = THREE.MathUtils.lerp(
      canRef.current.position.x,
      mousePosition.x * 1.2,
      0.05
    );
    canRef.current.position.y = THREE.MathUtils.lerp(
      canRef.current.position.y,
      -mousePosition.y * 0.6,
      0.05
    );
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.7}>
      <SodaCan ref={canRef} scale={scale} flavor={flavor} />
    </Float>
  );
}
