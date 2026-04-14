"use client";

import {
  Center,
  Environment,
  View,
} from "@react-three/drei";
import { type ReactNode, useRef, useState } from "react";
import { Group } from "three";
import gsap from "gsap";

import FloatingCan from "../components/FloatingCan";
import ArrowButton from "../components/ArrowButton";
import { WavyCircles } from "../components/WavyCircles";
import { FLAVORS } from "../constants/flavors";

const SPINS_ON_CHANGE = 8;

export type CarouselCanShowcaseProps = {
  heading?: ReactNode;
  priceCopy?: ReactNode;
  className?: string;
};

/**
 * Full-height flavor carousel: GSAP multi-revolution spin on the can group,
 * background + wavy SVG color sync, text cross-fade. Expects a parent `View` / `Canvas` setup.
 */
export default function CarouselCanShowcase({
  heading,
  priceCopy,
  className = "",
}: CarouselCanShowcaseProps) {
  const [currentFlavorIndex, setCurrentFlavorIndex] = useState(0);
  const sodaCanRef = useRef<Group>(null);

  function changeFlavor(index: number) {
    if (!sodaCanRef.current) return;

    const nextIndex = (index + FLAVORS.length) % FLAVORS.length;

    const tl = gsap.timeline();

    tl.to(
      sodaCanRef.current.rotation,
      {
        y:
          index > currentFlavorIndex
            ? `-=${Math.PI * 2 * SPINS_ON_CHANGE}`
            : `+=${Math.PI * 2 * SPINS_ON_CHANGE}`,
        ease: "power2.inOut",
        duration: 1,
      },
      0
    )
      .to(
        ".carousel-can-background, .wavy-circles-outer, .wavy-circles-inner",
        {
          backgroundColor: FLAVORS[nextIndex].color,
          fill: FLAVORS[nextIndex].color,
          ease: "power2.inOut",
          duration: 1,
        },
        0
      )
      .to(".carousel-can-text-wrapper", { duration: 0.2, y: -10, opacity: 0 }, 0)
      .to({}, { onStart: () => setCurrentFlavorIndex(nextIndex) }, 0.5)
      .to(".carousel-can-text-wrapper", { duration: 0.2, y: 0, opacity: 1 }, 0.7);
  }

  return (
    <section
      className={`carousel-can-showcase relative grid h-screen grid-rows-[auto,4fr,auto] justify-center overflow-hidden bg-white py-12 text-white ${className}`}
    >
      <div className="carousel-can-background pointer-events-none absolute inset-0 bg-[#710523] opacity-50" />

      <WavyCircles className="absolute left-1/2 top-1/2 h-[120vmin] -translate-x-1/2 -translate-y-1/2 text-[#710523]" />

      {heading != null && (
        <h2 className="relative text-center text-5xl font-bold">{heading}</h2>
      )}

      <div className="grid grid-cols-[auto,auto,auto] items-center">
        <ArrowButton
          onClick={() => changeFlavor(currentFlavorIndex + 1)}
          direction="left"
          label="Previous Flavor"
        />

        <View className="aspect-square h-[70vmin] min-h-40">
          <Center position={[0, 0, 1.5]}>
            <FloatingCan
              ref={sodaCanRef}
              floatIntensity={0.3}
              rotationIntensity={1}
              flavor={FLAVORS[currentFlavorIndex].flavor}
            />
          </Center>

          <Environment
            files="/hdr/lobby.hdr"
            environmentIntensity={0.6}
            environmentRotation={[0, 3, 0]}
          />
          <directionalLight intensity={6} position={[0, 1, 1]} />
        </View>

        <ArrowButton
          onClick={() => changeFlavor(currentFlavorIndex - 1)}
          direction="right"
          label="Next Flavor"
        />
      </div>

      <div className="relative mx-auto text-center">
        <div className="carousel-can-text-wrapper text-4xl font-medium">
          <p>{FLAVORS[currentFlavorIndex].name}</p>
        </div>
        {priceCopy != null && (
          <div className="mt-2 text-2xl font-normal opacity-90">{priceCopy}</div>
        )}
      </div>
    </section>
  );
}
