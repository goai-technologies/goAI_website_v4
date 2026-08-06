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
npm run dev:all
```

Open [http://localhost:5280](http://localhost:5280) (API on port `3010`).

`npm run dev:all` uses **mock** mode (`mocked: true` — no DB/email).

For real Supabase + Gmail submissions, see **[docs/PILOT_FORM_SETUP.md](./docs/PILOT_FORM_SETUP.md)** and run `npm run dev:all:live` after creating `.env`.

## Build & Deploy

```bash
npm run build
npm run preview
```

Deploy the `dist` folder to any static host. `public/_redirects` is included for SPA routing on Netlify and similar platforms.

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
