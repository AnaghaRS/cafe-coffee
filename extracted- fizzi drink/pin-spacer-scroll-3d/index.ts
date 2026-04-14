/**
 * Pin-spacer scroll + 3D extracts (GSAP ScrollTrigger `pin: true`).
 *
 * Integrate with a root `<Canvas>` that includes `<View.Port />` from `@react-three/drei`.
 */

export { default as SkyDivePinScene } from "./skydive/SkyDivePinScene";
export type { SkyDivePinSceneProps } from "./skydive/SkyDivePinScene";

export { default as SkyDivePinSection } from "./skydive/SkyDivePinSection";
export type { SkyDivePinSectionProps } from "./skydive/SkyDivePinSection";

export { default as AlternatingPinScene } from "./alternating/AlternatingPinScene";
export type { AlternatingPinSceneProps } from "./alternating/AlternatingPinScene";

export { default as AlternatingPinSection } from "./alternating/AlternatingPinSection";
export type {
  AlternatingPinSectionProps,
  AlternatingContentBlock,
} from "./alternating/AlternatingPinSection";

export { Bounded } from "./components/Bounded";
export { default as FloatingCan } from "./components/FloatingCan";
export { SodaCan, type SodaCanProps } from "./components/SodaCan";
export { useMediaQuery } from "./hooks/useMediaQuery";
