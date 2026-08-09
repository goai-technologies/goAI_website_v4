# goAI Solutions Website

Modern, story-driven marketing website for goAI Solutions — built from the [PRD](../Downloads/goai_solutions_website_redesign_prd.md) using the APDM delivery approach.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **Framer Motion** — scroll animations, loading screen, counters
- **Lucide React** — icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build & Deploy

```bash
npm run build
npm run preview
```

Deploy — `public/_redirects` is included for SPA routing.

## Routes

| Route | Page |
| --- | --- |
| `/` | Homepage (light/dark, follows the theme toggle) |
| `/app-on-demand` | App on Demand |
| `/experience` | **"We Are goAI"** — full-site immersive redesign, dark-only |

### `/experience` — the immersive redesign

A candidate replacement for `/`, carrying every homepage section in a dark,
editorial treatment built on the goAI logo colours (brand blue `#365f9a` →
light blue `#7dc4f0`, with brand gold `#f7d107` as the single accent).

- Palette lives in one place: [`src/lib/podTheme.ts`](src/lib/podTheme.ts)
- Page shell: [`src/pages/PodExperiencePage.tsx`](src/pages/PodExperiencePage.tsx)
- Sections: `src/sections/pod/` · shared parts: `src/components/pod/`
- Copy comes from the same `src/data/` files as the current homepage, so there
  is one source of truth for content.

To promote it to the homepage, point the `/` route at it in
[`src/App.tsx`](src/App.tsx):

```tsx
<Route path="/" element={<PodExperiencePage />} />
```

## Sections (PRD Journey)

1. Landing — hero workflow animation + CTAs
2. The Shift — traditional delivery bottlenecks
3. The Problem — interactive challenge cards
4. Introducing APDM — model explanation
5. Human + AI — split-screen comparison
6. How goAI Is Different — comparison table
7. Real Impact — animated counters on scroll
8. Projects — expandable case study cards
9. Clients — infinite logo carousel
10. Testimonials — auto-scrolling trust signals
11. Founders — leadership profiles
12. Origin Story — timeline
13. Blogs — thought leadership cards
14. Contact — form + social links

## Dynamic Features

- Loading screen (Thinking → Delivering)
- Floating AI network background
- Scroll reveal animations (fade, slide, scale)
- Active navigation highlighting
- Back-to-top button
- Animated metric counters

## Content Sources

All content is derived from the PRD and verified goAI public sources (goai.solutions, LinkedIn). No fabricated testimonials or metrics.
