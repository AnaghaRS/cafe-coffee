"use client";

import { View } from "@react-three/drei";
import { Bounded } from "../components/Bounded";
import SkyDivePinScene, { type SkyDivePinSceneProps } from "./SkyDivePinScene";

export type SkyDivePinSectionProps = SkyDivePinSceneProps & {
  /** Accessible label; defaults to `sentence` */
  ariaLabel?: string;
};

/**
 * Full-height section wired to ScrollTrigger on `.skydive`.
 * Requires a parent layout with R3F `<Canvas>` + `<View.Port />` (see README).
 */
export default function SkyDivePinSection({
  sentence,
  flavor,
  ariaLabel,
}: SkyDivePinSectionProps) {
  return (
    <Bounded className="skydive h-screen">
      <h2 className="sr-only">{ariaLabel ?? sentence ?? "Sky dive"}</h2>
      <View className="h-screen w-screen">
        <SkyDivePinScene sentence={sentence} flavor={flavor} />
      </View>
    </Bounded>
  );
}
