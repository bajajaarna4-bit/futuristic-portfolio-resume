# Aarna Bajaj — Futuristic Portfolio & Interactive Resume

A motion-rich, single-page developer portfolio and interactive resume built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP ScrollTrigger**, **Lenis**, and **jsPDF**.

## Features
- **Hero**: Pointer-reactive particle mesh canvas, split-text kinetic headline, and magnetic CTAs.
- **About & Stats**: GitHub profile integration, bio, and animated stat counters.
- **Skills Matrix**: Grouped interactive capability cards.
- **Projects**: Category filtering, 3D tilt cards, expandable architecture modal, and a *More Work* grid.
- **Experience & Education**: Scroll-driven GSAP timeline.
- **Interactive Resume + PDF**: On-page CV with 1-click `jsPDF` download and print stylesheet.
- **Theme & Accessibility**: Dark/Light mode toggle, custom desktop cursor, and `prefers-reduced-motion` support.

## Local Development
```bash
npm install
npm run sync:github   # optional: refresh data/github-sync.json
npm run dev
```

## Deploy to Vercel
Import this repository in Vercel with default Next.js settings (`npm run build`). No environment variables are required.
