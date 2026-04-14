/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import React, {
  forwardRef,
  useEffect,
  useRef,
  useState,
} from "react";
import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";

import { SodaCan } from "../components/SodaCan";
import type { CanFlavor } from "../constants/flavors";

export type LandingFloatingCanProps = {
  position: [number, number, number];
  rotation: [number, number, number];
  flavor?: CanFlavor;
  /** When true, plays a short GSAP bump + enables hover spin on inner mesh */
  onExplode?: boolean;
};

/**
 * Larger-scale floating can for landing / hero: `Float`, optional explode wiggle,
 * hover-driven spin — from Fizzi Zone landing slice.
 */
export const LandingFloatingCan = forwardRef<THREE.Group, LandingFloatingCanProps>(
  ({ position, rotation, flavor, onExplode }, ref) => {
    const groupRef = useRef<THREE.Group | null>(null);
    const [hovered, setHovered] = useState(false);

    const setRefs = (node: THREE.Group | null) => {
      groupRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<THREE.Group | null>).current = node;
    };

    useEffect(() => {
      const g = groupRef.current;
      if (g) g.rotation.set(...rotation);
    }, [rotation]);

    useEffect(() => {
      if (onExplode && groupRef.current) {
        gsap.to(groupRef.current.position, {
          y: position[1] + 0.5,
          duration: 0.08,
          repeat: 4,
          yoyo: true,
          ease: "power2.inOut",
        });
      }
    }, [onExplode, position]);

    useFrame(() => {
      const g = groupRef.current;
      if (!g) return;
      const can = g.children[0];
      if (hovered && can) (can as any).rotation.y += 0.01;
    });

    return (
      <group ref={setRefs} position={position as any}>
        <Float speed={1} rotationIntensity={0.4} floatIntensity={0.6}>
          <SodaCan
            scale={6}
            flavor={flavor}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
          />
        </Float>
      </group>
    );
  }
);

LandingFloatingCan.displayName = "LandingFloatingCan";
