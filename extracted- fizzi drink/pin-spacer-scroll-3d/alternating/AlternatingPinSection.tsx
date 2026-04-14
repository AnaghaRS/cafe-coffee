"use client";

import { View } from "@react-three/drei";
import clsx from "clsx";
import type { ReactNode } from "react";
import { Bounded } from "../components/Bounded";
import AlternatingPinScene, {
  type AlternatingPinSceneProps,
} from "./AlternatingPinScene";

export type AlternatingContentBlock = {
  heading: string;
  body?: ReactNode;
};

export type AlternatingPinSectionProps = AlternatingPinSceneProps & {
  sections: AlternatingContentBlock[];
  className?: string;
};

/**
 * Multi-screen height: pin is active from `.alternating-text-view` until
 * `.alternating-text-container` bottom — GSAP adds `.pin-spacer` beside the pinned View.
 */
export default function AlternatingPinSection({
  sections,
  flavor,
  className,
}: AlternatingPinSectionProps) {
  return (
    <Bounded
      className={clsx(
        "alternating-text-container relative bg-yellow-300 text-sky-950",
        className
      )}
    >
      <div>
        <div className="relative z-[100] grid">
          <View className="alternating-text-view absolute left-0 top-0 h-screen w-full">
            <AlternatingPinScene flavor={flavor} />
          </View>

          {sections.map((item, index) => (
            <div
              key={item.heading}
              className="alternating-section grid h-screen place-items-center gap-x-12 md:grid-cols-2"
            >
              <div
                className={clsx(
                  index % 2 === 0 ? "col-start-1" : "md:col-start-2",
                  "rounded-lg p-4 backdrop-blur-lg max-md:bg-white/30"
                )}
              >
                <h2 className="text-balance text-6xl font-bold">{item.heading}</h2>
                {item.body != null && (
                  <div className="mt-4 text-xl">{item.body}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Bounded>
  );
}
