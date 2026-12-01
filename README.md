# MyGliderStories — website

The marketing site for **MyGliderStories**, a small sugar glider care studio in Taman Klang Utama, Klang
(Selangor, Malaysia): nail trimming and grooming, a food and snack pantry, and overnight boarding —
appointments only.

It is a single-page React app with hash-based routes, no backend, and no build-time content service.
Everything the studio can change by itself (prices, copy, photos, FAQ) lives in one file.

- **Live site:** <https://heejh-ch.github.io/MyGliderStories-Website/>
- **Stack:** React 18 · TypeScript · Vite 5 · React Router 6 · plain CSS (no framework)
- **Hosting:** GitHub Pages, deployed by GitHub Actions from `main`
- **Status / to-do / known issues:** see [CATCH-UP.md](./CATCH-UP.md)

---

## Requirements

- [Bun](https://bun.sh) 1.x (**recommended** — the lockfile is `bun.lock` and CI uses Bun)
- or Node.js 20+ with npm, if you prefer (delete `bun.lock`, run `npm install`)

No API keys, accounts or environment variables are needed to run or build the site.

## Install and run

```bash
# 1. install dependencies
bun install

# 2. start the dev server (http://127.0.0.1:5173)
bun run dev
```

The dev server binds to `127.0.0.1` on port `5173`, so open <http://127.0.0.1:5173/> in a browser.

## Scripts

| Command | What it does |
| --- | --- |
| `bun run dev` | Vite dev server with hot reload on <http://127.0.0.1:5173> |
| `bun run build` | Type-checks with `tsc --noEmit`, then writes the production bundle to `dist/` |
| `bun run typecheck` | Types only (`tsc --noEmit`) |
| `bun run preview` | Serves the built `dist/` locally with `vite preview` |

`dist/` and `dev.log` are ignored by git.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy-pages.yml`:

1. `bun install --frozen-lockfile`
2. `bun run build`
3. upload `dist/` and deploy to GitHub Pages

So the workflow is: make your change → `bun run build` passes locally → commit → push to `main` →
Actions deploys. There is no manual upload step.

`vite.config.ts` sets `base: './'` so the same build works from a project subpath
(`/MyGliderStories-Website/`) as well as a domain root. Any reference to a file in `public/` goes
through `asset()` in `src/lib/asset.ts` — do not hard-code `/images/...`, or photos will 404 on Pages.

The site uses `HashRouter`, so routes look like `/#/services`. `public/404.html` redirects unknown
static paths back into the hash route, which means **refreshing any page never 404s**.

## Project structure

```
src/
  main.tsx                React entry, imports styles.css then editorial.css
  App.tsx                 Routes: /, /services, /boarding, /pantry, /story, /book, *
  data/content.ts         ← all business content: brand, prices, services, products, FAQ, testimonials
  pages/                  One file per route (Home, Services, Boarding, Pantry, Story, Book, NotFound)
  components/
    Layout.tsx            Header, footer, floating WhatsApp, route scroll handling, QuickBook mount
    Marquee.tsx           Endless editorial ticker used under the home hero
    QuickBook.tsx         Compact booking panel + the WhatsApp message builder
    ChapterRail.tsx       Fixed chapter dots on the home page (jumps between sections)
    Reveal.tsx            Scroll-in animation wrapper (variants: up, fade, left, right, scale, zoom, blur, mask)
    ui.tsx, Logo.tsx, Sparkles.tsx, TiltCard.tsx
  lib/hooks.ts            scrollToId, useScrollProgress, useInView, useParallax, reduced-motion
  lib/asset.ts            Prefixes public paths with Vite's BASE_URL
  styles.css              Design system: tokens, typography, motion, chrome, home sections
  pages.css               Page layer: page heroes, care, hotel, pantry, story, booking, overlays
public/
  images/                 The studio's real photos (and generated OG/poster images)
  404.html                Static-host fallback → hash route
  favicon.svg
```

`pages.css` is imported **after** `styles.css` and holds page-scoped rules; when a rule seems
to be ignored, check the later file first.

## Editing content

Almost everything is plain data in `src/data/content.ts`:

- `BRAND` — WhatsApp number, Instagram, hours, address, maps link
- `services` — name, price, unit, what's included, photo
- `products`, `boardingPerks`, `careSteps`, `faqs`, `testimonials`

Booking messages are built in two places and must stay in sync:
`src/components/QuickBook.tsx` (header panel) and `src/pages/Book.tsx` (full page). Both open
`wa.me` with a pre-filled message; nothing is sent to a server.

## Photos

`public/images/` holds the studio's photography and the product shots used across the site
(`og-image.jpg` is a copy of the hero). Keep filenames stable — `content.ts` references them
directly. `sharp` is installed as a dev dependency for one-off resizing/format work; the build
itself does not process images.

## House rules

- Photography is the studio's own: real sugar gliders, their real food and their real cage setups.
  Never add generated glider images — earlier attempts read as raccoons. If a new shot is needed,
  ask the owner for a photo; the food must stay true to the real range (frozen main food in
  nutrient cubes and chicken meatballs boiled in plain water) with no invented
  products such as a bottled nectar.
- No duplicate photo on the same page.
- Every route must survive a hard refresh (hash router + `404.html`).
- Keep `bun run build` green before pushing; that is exactly what CI runs, plus the deploy.
