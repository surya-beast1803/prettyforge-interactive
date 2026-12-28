# PrettyForge Interactive

Spatial EHS safety training, industrial digital twins and real-time archviz walkthroughs powered by **PrettyForge Spatial** (Tamil Nadu, India).

> Beautiful worlds. Engineered to perform.

Visual-first, light/white architectural studio design built with **Astro**, TypeScript, semantic HTML, modern CSS, and minimal vanilla JavaScript (mobile menu, lazy-loaded YouTube showreel, native `<details>` FAQ, safe scroll reveals).

All project imagery is stored locally and optimized in WebP under `public/assets/` with zero repeated assets across portfolio/proof cards.

---

## Local Setup

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

---

## Editing Site Data

All editable studio copy, email, canonical URL, image paths, YouTube IDs, PrettyForge Spatial content, capabilities, proof case studies, pilots, and FAQ live in:

```text
src/data/site.ts
```

To override the canonical URL at build time:

```bash
SITE_URL=https://prettyforgeinteractive.com npm run build
```

---

## Deployment (Vercel)

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Canonical URL:** `https://prettyforgeinteractive.com`
- **Contact:** `hello@prettyforgeinteractive.com`
