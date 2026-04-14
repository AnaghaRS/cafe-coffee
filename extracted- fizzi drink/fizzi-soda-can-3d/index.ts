/** Core GLTF + Float wrapper */
export { SodaCan, type SodaCanProps } from "./components/SodaCan";
export { default as FloatingCan } from "./components/FloatingCan";

/** Carousel UI helpers (used with `CarouselCanShowcase`) */
export { default as ArrowButton } from "./components/ArrowButton";
export { ArrowIcon } from "./components/ArrowIcon";
export { WavyCircles } from "./components/WavyCircles";

/** Flavor metadata */
export { FLAVORS, type CanFlavor, type FlavorEntry } from "./constants/flavors";

/** Hooks */
export { useMediaQuery } from "./hooks/useMediaQuery";

/** Motion / scenes */
export { default as HeroCanScene } from "./motion/HeroCanScene";
export type { HeroCanSceneProps } from "./motion/HeroCanScene";

export { default as CarouselCanShowcase } from "./motion/CarouselCanShowcase";
export type { CarouselCanShowcaseProps } from "./motion/CarouselCanShowcase";

export { InteractiveContactCan } from "./motion/InteractiveContactCan";
export type { InteractiveContactCanProps } from "./motion/InteractiveContactCan";

export { LandingFloatingCan } from "./motion/LandingFloatingCan";
export type { LandingFloatingCanProps } from "./motion/LandingFloatingCan";

export { LiquidParticles } from "./motion/LiquidParticles";
export type { LiquidParticlesProps } from "./motion/LiquidParticles";

export { default as AlternateScrollCanScene } from "./motion/AlternateScrollCanScene";
export type { AlternateScrollCanSceneProps } from "./motion/AlternateScrollCanScene";

export { default as SkyDiveScrollCanScene } from "./motion/SkyDiveScrollCanScene";
export type { SkyDiveScrollCanSceneProps } from "./motion/SkyDiveScrollCanScene";

export { ShakingCan } from "./motion/ShakingCan";
export type { ShakingCanProps } from "./motion/ShakingCan";

export { default as SodaLoaderScreen } from "./motion/SodaLoaderScreen";
export type { SodaLoaderScreenProps } from "./motion/SodaLoaderScreen";
