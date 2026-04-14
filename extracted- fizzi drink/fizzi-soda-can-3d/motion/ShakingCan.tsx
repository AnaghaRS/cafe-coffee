"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { SodaCan } from "../components/SodaCan";

export type ShakingCanProps = {
  /** 0–100 drives shake intensity (from loader progress) */
  progress: number;
  scale?: number;
};

/**
 * Procedural shake / jitter on `SodaCan` — from `SodaLoader`.
 */
export function ShakingCan({ progress, scale = 2 }: ShakingCanProps) {
  const canRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);

  useFrame((_state, delta) => {
    if (!canRef.current) return;

    timeRef.current += delta;

    const easedProgress = Math.pow(progress / 100, 1.8);
    const intensity = 0.01 + easedProgress * 0.08;
    const frequency = 0.3 + easedProgress * 1.7;

    const shake1 =
      Math.sin(timeRef.current * frequency * Math.PI * 2) * intensity;
    const shake2 =
      Math.sin(timeRef.current * frequency * Math.PI * 2 * 1.3 + 0.5) *
      intensity *
      0.5;
    const shake3 =
      Math.sin(timeRef.current * frequency * Math.PI * 2 * 0.7 + 1) *
      intensity *
      0.3;

    const jitterAmount = easedProgress * 0.003;
    const jitterX = (Math.random() - 0.5) * jitterAmount;
    const jitterY = (Math.random() - 0.5) * jitterAmount;

    canRef.current.position.y = shake1 + shake2 + jitterY;
    canRef.current.position.x = shake3 + jitterX;
    canRef.current.rotation.z = shake1 * 0.5;
  });

  return <SodaCan ref={canRef} scale={scale} />;
}
