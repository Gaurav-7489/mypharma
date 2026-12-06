# Mypharma Laboratories: website redesign

A ground-up redesign of [mypharma.org.in](https://www.mypharma.org.in/), the site of **Mypharma Laboratories**, a Kerala dermatology company founded on 12-12-2012. The aim of the site is unchanged: present the company and its two product lines, **Dermis** (prescription dermatology, 12 ranges) and **Cuteis** (cosmeceuticals, 5 ranges), to doctors, distributors and future employees, and make it easy to get in touch.

The original site had the right content but little hierarchy, mostly empty range pages and no motion. This version keeps all of the real content and product data and gives them an editorial, clinical-premium presentation.

## Stack

| | |
|---|---|
| Framework | React 19 + TypeScript, Vite |
| Styling | Tailwind CSS v4 (`@theme` tokens in `src/index.css`) |
| Motion | [Motion](https://motion.dev) (Framer Motion) for layout animations, springs, scroll-linked transforms and page transitions |
| Smooth scroll | [Lenis](https://lenis.darkroom.engineering/) |
| Routing | React Router 7 (legacy URLs such as `/products/dermis?range=antifungal` and `/aboutus` still work) |
| Graphics | Raw WebGL fragment shader (hero), SVG filters (liquid glass, gooey pour) |
| Type | Inter Tight (display), Inter (UI), JetBrains Mono (labels), all self-hosted via Fontsource |
| Palette | Graphite ink `#0b0f10`, cool off-white `#f1f1ef`, mist `#e4e7e6`, aqua accent `#a7e3da` / `#3d6b68` (tokens in `src/index.css`) |

## Highlights

- **Cinematic hero** (`Hero.tsx`). A full-screen looping video of dark liquid metal, a centred two-tone headline, monospace corner labels, a flagship product strip and a giant fading “Mypharma” wordmark that drifts up as you scroll. Headings across the site are two-tone: the `<em>` half is drawn in a softer grey. The video only plays while on screen and never plays for reduced-motion users. It was rendered from a WebGL shader, so it is royalty-free (`public/video/liquid-graphite.{webm,mp4}`).

- **Refractive liquid-glass hero** (`GlassHero.tsx`). This is not a CSS blur. The headline is laid out by the DOM, so it stays accessible and responsive, and is then redrawn into a WebGL texture. A fragment shader renders a flowing serum backdrop and a lens made of three spring-driven metaballs that follows the cursor. The lens refracts the type with a dome height profile, chromatic dispersion, Fresnel rim light and specular highlights. On touch devices it drifts on its own.
- **Liquid-glass UI surfaces** (`LiquidGlass.tsx`). The nav, filter bar, captions and buttons use a generated displacement map: an SDF of the rounded rect with a convex squircle profile. The map feeds a per-channel `feDisplacementMap` used as a `backdrop-filter`, so what sits behind the surface is actually bent. It falls back to frosted glass in browsers without SVG backdrop filters (Safari, Firefox).
- **Pour-scroll story** (`PourSection.tsx`). A pinned, scroll-driven scene: a pipette pours serum into a graduated flask while the company's milestones advance (2012 → Hairfaire → Top-10 ORG → GMP → PPF). The liquid surface is a live sine wave, with bubbles and gooey splash droplets.
- **Photo trail** (`ImageTrail.tsx`). Product shots drop along the cursor path with velocity drift. On touch devices a ghost cursor traces a Lissajous curve.
- **Flip-book catalogue** (`FlipBook.tsx`). A 3D page-turning formulary with a cover, contents and one spread per range (intro on the left, products on the right). Supports click, drag or swipe, arrow keys and chapter chips, and switches to single-page mode on mobile.
- Sticky stacking cards for the two lines, a pinned horizontal "mega brands" rail, scroll-lit statement text, a counting stats bento, magnetic liquid-fill buttons, a curtain page transition, and a mega-menu with a circular-reveal mobile menu.
- **Products**: a filterable catalogue (line / range / ingredient search) with animated layout, plus a detail page for every product with a 3D tilt image, composition table and related products.
- **About, Careers, Gallery (lightbox), 404**, all real content.
- Respects `prefers-reduced-motion`, has a skip link and keyboard-operable controls, and pauses WebGL when the hero is off-screen.

Inspiration for several patterns came from [21st.dev](https://21st.dev/) and [skiper-ui.com](https://skiper-ui.com/): image trail, stacking cards and magnetic buttons. These are written from scratch here, so the project has no runtime dependency on either registry.

## Getting started

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build && npm run preview
```

Deploys as a static SPA. `vercel.json` and `public/_redirects` (Netlify) add the history fallback.

## Project structure

```
src/
  components/   GlassHero, LiquidGlass, PourSection, ImageTrail, FlipBook, Nav, Footer, Sections, ...
  pages/        Home, Products, ProductPage, About, Careers, Gallery, NotFound
  data/         catalog.json (+ typed catalog.ts), gallery.ts
public/img/     optimized WebP product & site imagery (taken from the original site)
```

## Content notes for the client

- **Catalogue data** (`src/data/catalog.json`) was taken from the live site: 64 unique products, with images converted to WebP. Product copy is reproduced as-is. Some entries need a medical review before launch. For example, the Alergifre description begins with an unrelated sentence about neural tube defects, and 33 products have no description. Eight products have no image yet and show a typographic placeholder.
- **Gallery**: the live site loads its photos from Firebase, which this build does not connect to. Add photos to `public/img/gallery/` and list them in `src/data/gallery.ts`. Categories with no photos show a "coming soon" state.
- **Contact & careers forms** open the visitor's email app pre-filled to `admin@mypharma.org.in`. No backend is needed. Swap in a form service if one is preferred.
- Social links were left out because the original site's icons had no URLs.
- The emblem in the nav is a vector redraw in the spirit of the original logo. The original PNG is kept at `public/img/site/logo.png`.
