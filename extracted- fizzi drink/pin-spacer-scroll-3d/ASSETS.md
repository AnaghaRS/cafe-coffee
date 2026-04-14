# Required static assets

Copy these from `fizzi-arj/public/` (or your art pipeline) into the **public root** of the target project so URLs resolve (e.g. `/models/Soda-can.gltf`).

## Model & labels (SodaCan)

- `models/Soda-can.gltf`
- `labels/lemon-lime.png`
- `labels/grape.png`
- `labels/cherry.png`
- `labels/strawberry.png`
- `labels/watermelon.png`

## HDR environments (drei `Environment`)

- `hdr/field.hdr` — SkyDive scene
- `hdr/lobby.hdr` — Alternating scene (and Hero in main app)

## Text3D font (SkyDive `ThreeText3D`)

- `fonts/Alpino_Variable_Regular.json` — typeface for `Text3D` geometry

## Optional (font CSS in main app)

- `fonts/Alpino-Variable.woff2` — used by `next/font` in layout, not required for these extracts if you only need the 3D text JSON above.

If any file is missing, you will see failed network requests in the browser console for that path.
