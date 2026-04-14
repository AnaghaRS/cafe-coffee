"use client";

import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { ShakingCan } from "./ShakingCan";

function LoaderBubbles({ progress }: { progress: number }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bubblesCreatedRef = useRef(0);
  const maxBubbles = 400;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const easedProgress = Math.pow(progress / 100, 2.5);
    const targetBubbles = Math.floor(easedProgress * maxBubbles);

    const bubblesNeeded = targetBubbles - bubblesCreatedRef.current;

    if (bubblesNeeded <= 0) return;

    const batchSize = Math.min(bubblesNeeded, 20);

    for (let i = 0; i < batchSize; i++) {
      const bubble = document.createElement("div");
      bubble.classList.add("fizzi-loader-bubble");

      const size = gsap.utils.random(30, 60);
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.left = `${gsap.utils.random(0, 100)}%`;
      bubble.style.bottom = "-100px";

      bubble.style.background = `
        radial-gradient(circle at 30% 30%, rgba(254, 232, 50, 0.9), rgba(254, 232, 50, 0.3) 60%, rgba(254, 232, 50, 0.1))
      `;
      bubble.style.boxShadow = `
        0 0 15px rgba(254, 232, 50, 0.7),
        inset 0 0 20px rgba(255, 255, 255, 0.4)
      `;
      bubble.style.borderRadius = "50%";
      bubble.style.position = "absolute";
      bubble.style.opacity = "1";
      bubble.style.mixBlendMode = "screen";
      bubble.style.pointerEvents = "none";

      container.appendChild(bubble);

      const riseDuration = gsap.utils.random(4, 9);
      const shimmerDuration = gsap.utils.random(1, 2);

      gsap.fromTo(
        bubble,
        {
          y: 0,
          opacity: 1,
          scale: gsap.utils.random(0.7, 1),
        },
        {
          y: `-${gsap.utils.random(window.innerHeight + 200, window.innerHeight + 500)}`,
          opacity: 1,
          duration: riseDuration,
          delay: gsap.utils.random(0, 0.5),
          ease: "sine.inOut",
          onComplete: () => {
            bubble.remove();
          },
        }
      );

      gsap.to(bubble, {
        scale: "+=0.15",
        opacity: 1,
        duration: shimmerDuration,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      bubblesCreatedRef.current++;
    }
  }, [progress]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed left-0 top-0 z-[5] h-full w-full overflow-hidden"
    />
  );
}

export type SodaLoaderScreenProps = {
  title?: string;
  className?: string;
};

/**
 * Full-screen loading UI: DOM bubbles + R3F shaking can — from `SodaLoader`.
 */
export default function SodaLoaderScreen({
  title = "Fizzing up your Experience...",
  className = "",
}: SodaLoaderScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 0.5;
      });
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#FE6334] ${className}`}
    >
      <div className="absolute top-32 z-50 text-center text-6xl font-extrabold text-[#FEE832]">
        {title}
      </div>

      <LoaderBubbles progress={progress} />

      <div className="absolute bottom-32 z-50 text-4xl font-extrabold text-[#FEE832] drop-shadow-[0_0_10px_rgba(254,232,50,0.7)]">
        {Math.floor(progress)}%
      </div>

      <Canvas className="h-screen w-full" camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[3, 3, 5]} intensity={1.2} />

        <ShakingCan progress={progress} />

        <Environment files="/hdr/field.hdr" environmentIntensity={1.2} />
      </Canvas>
    </div>
  );
}
