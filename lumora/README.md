# Lumora — Independent Design & Engineering Studio

A single-page marketing site built as **one self-contained `index.html`**. No build
step, no framework, no bundler — just HTML, CSS and ES modules, with two libraries
pulled in through a native importmap.

## Run it

```bash
node lumora/serve.mjs 4173
```

Then open <http://localhost:4173>.

Any static server works. It must be served over `http://` (not opened as a
`file://` path) because the page uses ES modules and an importmap. Do **not**
serve it through a bundler — Vite and friends rewrite the bare `lenis` / `three`
specifiers at transform time and fail, since those come from the importmap CDN
rather than `node_modules`.

## What's inside

| Section | Notes |
| --- | --- |
| Page loader | Counts `000 → 100` over 1300ms (easeInOutCubic), then slides up. Gates every hero reveal. |
| Header | Overlay nav + live local clock, ticking every second. |
| Hero | Full-bleed **liquid reveal** — the pointer paints a soft brush trail of a second photo over the first, on canvas. |
| About | Word-by-word scroll reveal of the studio statement. |
| Create band | We / Build / → / Better pills. |
| **Dimension** | **The 3D feature** — see below. |
| Portfolio | Four black cards with 3D pointer tilt. |
| Services | Four hover-fill rows. |
| Stats | Scroll-driven count-up (`top bottom` → `center center`). |
| Footer | CTA, link columns, watermark. |
| Nav menu / Request modal | Full-screen overlays; the modal's submit is stubbed — nothing is sent anywhere. |

## The 3D feature

`#dimension` renders the Lumora mark as real geometry in WebGL (three.js):

- The brand's four-point spark SVG path is rebuilt as a `THREE.Shape` and run
  through `ExtrudeGeometry` with a bevel, so it has genuine depth and edges.
- Lighting is a key/rim/fill rig plus a **procedural environment map** — a small
  gradient canvas run through `PMREMGenerator` — which is what gives the metal
  something to reflect without shipping an HDR file or the three.js addons bundle.
- Three switchable materials: **Ink**, **Accent**, **Chrome**.
- Drag to orbit, hover for parallax, and scroll to tilt. Motion is damped by a
  small spring integrator rather than eased transitions.
- Degrades safely: no WebGL → flat CSS mark; `prefers-reduced-motion` → a single
  static frame, with material switching still working.

Portfolio and hero cards additionally use CSS 3D (`perspective` + `translateZ`
layers) for a pointer-tracked tilt, disabled on touch and under reduced motion.

## Layout system

Everything is sized in `rem`, and the root font-size tracks the viewport, so the
design scales proportionally rather than reflowing:

- Below 1920px, media queries set `html { font-size }` to `16 * 100 / baseWidth` vw
  at base widths 1920 / 1440 / 1024 / 360.
- Above 1920px, a small runtime interpolation (damping coefficient `0.6666`)
  keeps it growing on large displays.

## Assets

The two hero photographs are loaded from a public bucket and are the page's only
external images. Both serve `Access-Control-Allow-Origin: *`, which the liquid
reveal needs — it reads them back out of a canvas.

Note the mapping is deliberately crossed: `after.jpg` is the always-visible base
image, and `before.jpg` is the one painted in under the cursor.
