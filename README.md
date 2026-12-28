# PrettyForge Interactive

Founder-led Unity, XR, and real-time 3D overflow production support website for **PrettyForge Interactive**.

> Beautiful worlds. Engineered to perform.

Visual-first, light/white architectural studio design built with **Astro**, TypeScript, semantic HTML, modern CSS, and minimal vanilla JavaScript (mobile menu, lazy-loaded YouTube showreel, native `<details>` FAQ, subtle scroll reveals).

All project imagery is stored locally and optimized in WebP under `public/assets/`.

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

All editable studio copy, email, canonical URL, image paths, YouTube IDs, projects, services, pilots, and FAQ live in:

```text
src/data/site.ts
```

To override the canonical URL at build time:

```bash
SITE_URL=https://prettyforge.shop npm run build
```

---

## Deployment (Vercel / Cloudflare Pages)

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Planned canonical URL:** `https://prettyforge.shop`

---

## Pending Before Public Outreach

- Confirm `prettyforge.shop` domain purchase and DNS setup.
- Confirm `hello@prettyforge.shop` mailbox activation (Zoho DNS/MX/SPF/DKIM/DMARC).
- Push repository to GitHub (`prettyforge-interactive`) once write access is available.
