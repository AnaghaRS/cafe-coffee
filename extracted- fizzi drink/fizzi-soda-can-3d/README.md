# Fizzi soda can — 3D model & motion (extract)

Portable copy of **everything in the Fizzi app that drives the GLTF soda can**: the mesh (`SodaCan`), the Drei `Float` wrapper (`FloatingCan`), **flavor label constants**, and **motion / scene recipes** that animate the can (GSAP, `useFrame`, carousel spin, loader shake, landing hover/explode, contact mouse-follow).

## Layout

| Path | Contents |
|------|-----------|
| `components/` | `SodaCan`, `FloatingCan`, carousel helpers `WavyCircles`, `ArrowButton`, `ArrowIcon` |
| `constants/` | `FLAVORS` (name + color + flavor key) |
| `motion/` | Scene-level compositions: Hero, Carousel, Contact, Landing, Loader, Alternate scroll, SkyDive scroll |

## Dependencies (peer / install in target app)

- `react`, `react-dom`, `three`, `@types/three`
- `@react-three/fiber`, `@react-three/drei`
- `gsap`, `@gsap/react`
- `clsx` (ArrowButton)

Optional: root **`Canvas` + `View` + `View.Port`** for slices that use `<View>` (Hero desktop pattern, Carousel, SkyDive-style sections). See `fizzi-arj/src/components/ViewCanvas.tsx`.

## Assets

See [ASSETS.md](./ASSETS.md). You need the GLTF, label PNGs, and HDR files referenced in the motion scenes you import.

## Usage

```tsx
import {
  SodaCan,
  FloatingCan,
  HeroCanScene,
  CarouselCanShowcase,
} from "@/extracted/fizzi-soda-can-3d";
```

Wire your bundler path alias to `extracted/fizzi-soda-can-3d` or copy the folder into `src/`.

## Source map (Fizzi app)

| Extract | Original location |
|---------|-------------------|
| `SodaCan`, `FloatingCan` | `fizzi-arj/src/components/` |
| `HeroCanScene` | `fizzi-arj/src/slices/Hero/Scene.tsx` (Zustand `useStore` replaced with optional `onSceneReady`) |
| `CarouselCanShowcase` | `fizzi-arj/src/slices/Carousel/index.tsx` |
| `InteractiveContactCan` | `fizzi-arj/src/slices/ContactUs/index.tsx` (`InteractiveCan`) |
| `LandingFloatingCan`, `LiquidParticles` | `fizzi-arj/src/slices/FizziZoneLanding/index.tsx` |
| `ShakingCan`, `SodaLoaderScreen` | `fizzi-arj/src/components/SodaLoader.tsx` |
| `AlternateScrollCanScene` | `fizzi-arj/src/slices/AlternateText/Scene.tsx` |
| `SkyDiveScrollCanScene` | `fizzi-arj/src/slices/SkyDive/Scene.tsx` (also mirrored in `extracted/pin-spacer-scroll-3d`) |

A separate **`extracted/pin-spacer-scroll-3d`** package focuses on ScrollTrigger pin wrappers (`SkyDivePinSection`, `AlternatingPinSection`). This **`fizzi-soda-can-3d`** package includes the **SkyDive** and **Alternate** 3D scenes here so you can reuse can motion without pulling both folders—paths are the same.
