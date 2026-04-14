"use client";

import { Cloud, Clouds, Environment, Text3D } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import FloatingCan from "../components/FloatingCan";
import { useMediaQuery } from "../hooks/useMediaQuery";
import type { SodaCanProps } from "../components/SodaCan";

gsap.registerPlugin(ScrollTrigger);

export type SkyDiveScrollCanSceneProps = {
  sentence: string | null;
  flavor?: SodaCanProps["flavor"];
};

/**
 * Sky dive “hero”: pinned scroll (`.skydive`), clouds, 3D text, spinning + translating can.
 * Same behavior as `fizzi-arj/src/slices/SkyDive/Scene.tsx` / `extracted/pin-spacer-scroll-3d`.
 */
export default function SkyDiveScrollCanScene({
  sentence,
  flavor = "lemonLime",
}: SkyDiveScrollCanSceneProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const canRef = useRef<THREE.Group | null>(null);
  const cloud1Ref = useRef<THREE.Group | null>(null);
  const cloud2Ref = useRef<THREE.Group | null>(null);
  const cloudsRef = useRef<THREE.Group | null>(null);
  const wordsRef = useRef<THREE.Group | null>(null);

  const ANGLE = 75 * (Math.PI / 180);

  const getXPosition = (distance: number) => distance * Math.cos(ANGLE);
  const getYPosition = (distance: number) => distance * Math.sin(ANGLE);

  const getXYPositions = (distance: number) => ({
    x: getXPosition(distance),
    y: getYPosition(-1 * distance),
  });

  useGSAP(() => {
    if (
      !cloudsRef.current ||
      !canRef.current ||
      !wordsRef.current ||
      !cloud1Ref.current ||
      !cloud2Ref.current
    )
      return;

    gsap.set(cloudsRef.current.position, { z: 10 });
    gsap.set(canRef.current.position, {
      ...getXYPositions(-4),
    });

    gsap.set(
      wordsRef.current.children.map((word) => word.position),
      { ...getXYPositions(7), z: 2 },
    );

    gsap.to(canRef.current.rotation, {
      y: Math.PI * 2,
      duration: 1.7,
      repeat: -1,
      ease: "none",
    });

    const DISTANCE = 15;
    const DURATION = 6;

    gsap.set([cloud2Ref.current.position, cloud1Ref.current.position], {
      ...getXYPositions(DISTANCE),
    });

    gsap.to(cloud1Ref.current.position, {
      y: `+=${getYPosition(DISTANCE * 2)}`,
      x: `+=${getXPosition(DISTANCE * -2)}`,
      ease: "none",
      repeat: -1,
      duration: DURATION,
    });

    gsap.to(cloud2Ref.current.position, {
      y: `+=${getYPosition(DISTANCE * 2)}`,
      x: `+=${getXPosition(DISTANCE * -2)}`,
      ease: "none",
      repeat: -1,
      delay: DURATION / 2,
      duration: DURATION,
    });

    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".skydive",
        pin: true,
        start: "top top",
        end: "+=1800",
        scrub: 3,
      },
    });

    scrollTl
      .to("body", {
        backgroundColor: "#C0F0F5",
        overwrite: "auto",
        duration: 0.1,
      })
      .to(cloudsRef.current.position, { z: 0, duration: 0.3 }, 0)
      .to(
        canRef.current.position,
        {
          x: 0,
          y: 0,
          duration: 0.3,
          ease: "back.out(1.7)",
        },
        0
      )
      .to(
        wordsRef.current.children.map((word) => word.position),
        {
          x: getXPosition(-30),
          y: -1 * getYPosition(-10),
          z: -7,
          stagger: 0.1,
        },
        0
      )
      .to(
        canRef.current.position,
        {
          ...getXYPositions(4),
          duration: 0.5,
          ease: "back.in(1.7)",
        },
        "+=0"
      )
      .to(cloudsRef.current.position, { z: 7, duration: 0.5 });
  });

  return (
    <group ref={groupRef}>
      <group rotation={[0, 0, 0.5]}>
        <FloatingCan
          ref={canRef}
          flavor={flavor}
          rotationIntensity={0}
          floatIntensity={3}
          floatSpeed={3}
        >
          <pointLight intensity={30} color="#8C0413" decay={0.6} />
        </FloatingCan>
      </group>

      <Clouds ref={cloudsRef}>
        <Cloud ref={cloud1Ref} bounds={[10, 10, 2]} />
        <Cloud ref={cloud2Ref} bounds={[10, 10, 2]} />
      </Clouds>

      <group ref={wordsRef}>
        {sentence && <ThreeText3D sentence={sentence} color="#D95494" />}
      </group>

      <ambientLight intensity={2} color="#9DDEFA" />
      <Environment files="/hdr/field.hdr" environmentIntensity={1.5} />
    </group>
  );
}

function ThreeText3D({
  sentence,
  color = "white",
  size = 0.5,
  height = 0.2,
}: {
  sentence: string;
  color?: string;
  size?: number;
  height?: number;
}) {
  const words = sentence.toUpperCase().split(" ");
  const isDesktop = useMediaQuery("(min-width: 950px)", true);

  const wordSize = isDesktop ? size : size * 0.5;

  const charWidth = wordSize * 1;
  const spaceWidth = wordSize * 1.8;

  const totalWidth = words.reduce((sum, w, i) => {
    const wWidth = w.length * charWidth;
    return sum + wWidth + (i < words.length - 1 ? spaceWidth : 0);
  }, 0);

  let xOffset = totalWidth / 10;

  return words.map((word, i) => {
    const wordWidth = word.length * charWidth;
    const x = xOffset + wordWidth / 2;

    xOffset += wordWidth + spaceWidth;

    return (
      <Text3D
        key={`${word}-${i}`}
        font="/fonts/Alpino_Variable_Regular.json"
        size={wordSize}
        height={height}
        curveSegments={12}
        bevelEnabled
        bevelThickness={0.03}
        bevelSize={0.02}
        bevelSegments={5}
        position={[x, 0, 0]}
      >
        {word}
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.7} />
      </Text3D>
    );
  });
}
