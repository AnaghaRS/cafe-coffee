# Pin-spacer + scroll-driven 3D (extracted from Fizzi)

This folder is a **portable extract** of the sections that use **GSAP ScrollTrigger** with `pin: true`. When ScrollTrigger pins an element, GSAP injects a wrapper element with class **`pin-spacer`** in the DOM to preserve scroll distance—that is the “pin-spacer section” behavior.

## What is included

| Recipe | Trigger / pin | 3D & motion |
|--------|----------------|-------------|
| **SkyDive** | `.skydive` — `pin: true`, `end: "+=1800"`, `scrub: 3` | Drei `Cloud`/`Clouds`, `Text3D` sentence, `FloatingCan`, `Environment`, body background tween |
| **Alternating** | `.alternating-text-view` → `endTrigger: .alternating-text-container` | `FloatingCan` moves/rotates per `.alternating-section`; container background cross-fades |

Supporting code copied as-is from the main app: **`FloatingCan`**, **`SodaCan`**, **`Bounded`**, **`useMediaQuery`**.

## How to use in another Next.js (or React) app

1. **Dependencies** (match your stack or adjust versions):

   - `react`, `react-dom`
   - `three`, `@types/three`
   - `@react-three/fiber`, `@react-three/drei`
   - `gsap`, `@gsap/react`
   - `clsx` (for `Bounded`)

2. **Root canvas (R3F “View” pattern)**  
   The original site renders a single fixed `<Canvas>` with `<View.Port />` in the layout, and each section uses `<View className="...">...</View>` so 3D scenes stack in one WebGL context. Copy the same pattern from `fizzi-arj/src/components/ViewCanvas.tsx` and `fizzi-arj/src/app/layout.tsx`.

3. **Import the section** you need:

   ```tsx
   import { SkyDivePinSection } from "@/extracted/pin-spacer-scroll-3d";
   // or AlternatingPinSection
   ```

4. **Assets** — See [ASSETS.md](./ASSETS.md). Without the GLTF, labels, HDR, and Text3D font JSON, the 3D parts will not load correctly.

5. **Classes must match** — ScrollTrigger targets these selectors:

   - SkyDive: **`.skydive`**
   - Alternating: **`.alternating-text-view`**, **`.alternating-text-container`**, **`.alternating-section`** (one per content block)

## Files

```
pin-spacer-scroll-3d/
  README.md
  ASSETS.md
  index.ts
  components/     # FloatingCan, SodaCan, Bounded
  hooks/          # useMediaQuery
  skydive/        # SkyDivePinScene, SkyDivePinSection
  alternating/    # AlternatingPinScene, AlternatingPinSection
```

## Notes

- **Hero** in the original app uses scroll scrubbing on `.hero` but does **not** use `pin: true`; it is not part of this extract.
- Tweening **`document.body`** background (SkyDive) affects the whole page—keep that in mind when composing layouts.
