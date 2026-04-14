# Assets

The **`assets/`** folder holds **many** raster and vector files. The **menu carousel** cycles through **all** transparent cutouts except the logo (`js/main.js` → `MENU`). Elsewhere (hero, landing, etc.) the site still centers the same **logo / paper / frappe** trio for branding.

## Wired in the site today

| File | Role |
|------|------|
| `coffee-logo-removebg-preview.png` | Favicons, header/footer logo canvases, particle strip, social preview, `loader.html` |
| `coffeepaper2-removebg-preview.png` | Hero paper, landing roast paper, off-screen hero WebGL texture source, particle row; **menu carousel** slide; CSS backdrop on particle section |
| `nuts-removebg-preview.png` | **Interactive** panel (`#interactive-product-img`) — pointer + GSAP tilt |
| `frappe-removebg-preview (1).png` | Hero drink, **menu carousel** (first slide), landing, story, particle row |
| **All other `*-removebg-preview.png` cutouts** (no logo) | **Menu carousel only** — one slide per drink / paper asset; see `MENU` in `js/main.js`. |

**Preload** (`js/preload-assets.js`) lists **every** transparent PNG used on the site (including all carousel cuts) so swaps stay instant.

**Vectors (SVG)** — `bean-icon.svg`, `grain-texture.svg`, `og-cover.svg`, `logo-mark.svg` — used as `<img>`, CSS `url()`, or meta `og:image` as documented below.

**Stack:** `js/png-to-canvas.js` draws PNGs onto `<canvas data-png-src="…">`. **Three.js** on `#hero-canvas` uses a soft **CanvasTexture** from the paper source canvas (no mesh cups). **GSAP + ScrollTrigger** drive motion.

**Tip:** Renaming `frappe-removebg-preview (1).png` to remove the space avoids URL-encoding issues; update every reference and `preload-assets.js`.

---

## Full inventory — `assets/*.png` (transparent cutouts)

These sit next to each other in `assets/`. **Logo** is branding-only; the rest appear in the **menu carousel** and/or other sections as listed above.

| File |
|------|
| **coffee-logo-removebg-preview.png** (site-wide branding, not in carousel) |
| **coffeepaper2-removebg-preview.png** |
| coffee_paper-removebg-preview.png |
| **frappe-removebg-preview (1).png** |
| avocado-removebg-preview.png |
| banana-removebg-preview.png |
| berry-removebg-preview.png |
| biscoff-removebg-preview.png |
| blueberry-removebg-preview.png |
| caramel_coffee-removebg-preview.png |
| coco_coffee-removebg-preview.png |
| cocolateshake-removebg-preview.png |
| cold_coffee-removebg-preview.png |
| cold_coffee3-removebg-preview.png |
| mango-removebg-preview.png |
| nuts-removebg-preview.png |
| oreo-removebg-preview.png |
| redvelvet-removebg-preview.png |
| salted_caramel-removebg-preview.png |
| strawberry-removebg-preview.png |

---

## Full inventory — `assets/*.svg`

| File | Typical use |
|------|-------------|
| `bean-icon.svg` | Story steps, particle row beans, section labels (`::before`), `loader.html` |
| `grain-texture.svg` | Hero / grain overlays via CSS |
| `logo-mark.svg` | Optional vector mark |
| `og-cover.svg` | Social preview + `og:image` / `twitter:image` |

---

## `assets/with bg/` — photos with background

JPEG/PNG originals (not wired on the main page). Useful as references or if you switch to non–cutout imagery. Filenames include spaces (e.g. `caramel coffee.jpg`); encode as `%20` in URLs if you use them on the web.

| Files |
|-------|
| avocado.jpg, banana.jpg, berry.jpg, biscoff.jpg, blueberry.jpg |
| caramel coffee.jpg, coco coffee.jpg, coffee paper.jpg, coffee-logo.jpg, coffeepaper2.jpg |
| cold coffee.jpg, cold coffee.png, cold coffee2.jpg, cold coffee3.png |
| mango.jpg, nuts.jpg, oreo.jpg, redvelvet.jpg, salted caramel.jpg, strawberry.jpg |

---

## Loader

`loader.html` (with `css/loader.css` + `js/loader.js`) is separate from `index.html`.

---

## Optional upgrades

1. **Use more cutouts** — Point new `<canvas data-png-src="assets/…">` entries at any row in the PNG table, and add the same URL to `preload-assets.js` if it should load before animation.
2. **3D** — `THREE.TextureLoader` or `CanvasTexture` from a 2D canvas; see `main.js` hero paper plane.
3. **Local preview** — Prefer HTTP, e.g. `npx --yes serve .`, instead of `file://` for WebGL and scroll.
