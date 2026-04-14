"use client";

import FloatingCan from "../components/FloatingCan";
import { Environment } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import type { CanFlavor } from "../constants/flavors";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type AlternateScrollCanSceneProps = {
  flavor?: CanFlavor;
};

/**
 * Single floating can + scroll-synced motion tied to `.alternating-text-view` /
 * `.alternating-text-container` / `.alternating-section` — from Alternate Text slice.
 */
export default function AlternateScrollCanScene({
  flavor = "strawberryLemonade",
}: AlternateScrollCanSceneProps) {
  const canRef = useRef<Group>(null);

  const bgColors = ["#FFA6B5", "#E9CFF6", "#CBEF9A"];
  const isDesktop = useMediaQuery("(min-width: 768px)", true);

  useGSAP(
    () => {
      if (!canRef.current) return;

      const sections = gsap.utils.toArray(".alternating-section");

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".alternating-text-view",
          endTrigger: ".alternating-text-container",
          pin: true,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      sections.forEach((_, index) => {
        if (!canRef.current || index === 0) return;

        const isOdd = index % 2 !== 0;

        const xPos = isDesktop ? (isOdd ? -1 : 1) : 0;
        const rotY = isDesktop ? (isOdd ? 0.4 : -0.4) : 0;

        scrollTl.to(canRef.current.position, {
          x: xPos,
          ease: "circ.inOut",
          duration: 1,
        });

        scrollTl.to(
          canRef.current.rotation,
          {
            y: rotY,
            ease: "back.inOut",
            duration: 1,
          },
          "<"
        );

        const bg = bgColors[index % bgColors.length];
        scrollTl.to(
          ".alternating-text-container",
          {
            backgroundColor: bg,
            duration: 0.5,
          },
          "<"
        );
      });
    },
    { dependencies: [isDesktop] }
  );

  return (
    <group
      ref={canRef}
      position-x={isDesktop ? 1 : 0}
      position-y={isDesktop ? -0.3 : 0}
    >
      <FloatingCan flavor={flavor} />
      <Environment files={"/hdr/lobby.hdr"} environmentIntensity={1.5} />
    </group>
  );
}
