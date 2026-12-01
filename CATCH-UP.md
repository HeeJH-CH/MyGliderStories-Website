# CATCH-UP — MyGliderStories website

_Last updated: 30 November 2026 · `main` @ `bd59c36`_

A single page to get up to speed: what the site is, what just changed, what is still open, and where
each thing lives. Read this with the [README](./README.md) (install/run/deploy).

---

## 1. Where things stand

The site is live on GitHub Pages and deploys automatically on every push to `main`:

**<https://heejh-ch.github.io/MyGliderStories-Website/>**

- React 18 + TypeScript + Vite, hash routes (`/#/services`, `/#/book`, …), no backend.
- Six pages: Home, Care (`/services`), Hotel (`/boarding`), Pantry (`/pantry`), Our story (`/story`),
  Book (`/book`), plus a 404.
- Every conversion ends at WhatsApp — no checkout, no payments, no database.
- All editable content is in `src/data/content.ts`.
- `bun run build` is green; that is the same command CI runs before deploying.

### What works end to end (verified in the browser)

- Header **Book a slot** opens the quick booking panel on every page; it collects name, WhatsApp
  number, service, glider count, **preferred date**, **preferred time** and notes, then opens WhatsApp
  with all of it in the message and closes. Escape, the backdrop and the × all close it; background
  scroll is locked while it is open.
- The full `/book` page has the same fields plus a "copy the message" fallback after sending.
- Home has a fixed chapter rail (10 chapters) that jumps to each section and highlights the one you
  are reading; desktop scroll-snap lands each section at the top of the screen.
- The footer photo-credit line is gone.
- Hard-refreshing any route redraws the same page (hash router + `public/404.html`).

### Not verified, worth a human look

- **The animations were never watched running.** The browser tab used for testing reports itself as
  backgrounded, so `requestAnimationFrame` and `IntersectionObserver` do not fire there. Scroll on
  the home page once on a normal browser: entrances (fade / blur / zoom) should play as each section
  arrives.
- Snap feel on a real trackpad/trackpad-less mouse. It is `proximity`, desktop only (≥ 981px), so it
  should never trap the scroll — but it is a taste call.

---

## 2. Recently shipped

| Change | Where |
| --- | --- |
| Logo is the studio's own lockup — coral script wordmark with the glider mascot — used as one image, with the mascot cropped out for the favicon and studio watermark | `src/components/Logo.tsx`, `public/logo.png`, `public/logo-glider.png`, `public/favicon.png`, `.logo img` in `styles.css` |
| All glider photography replaced with the studio's real photos: a glider on a hand, a face close-up, a glider in its pouch, nail trimming, nutrient cubes and boiled meatballs, cropped from the owner's shots | `public/images/*`, `og-image.jpg` |
| Home hero rebuilt around a real photo print instead of a full-bleed backdrop and wash; the old generated gallery is gone | `src/pages/Home.tsx`, `.hero__aura` / `.hero__photo` in `styles.css` |
| Catalogue cut to the real range only: frozen main food in nutrient cubes and chicken meatballs boiled in plain water and frozen. Calcium dust, pouches, fruit pouches and starter boxes removed | `src/data/content.ts`, `src/pages/Pantry.tsx`, `src/pages/Services.tsx`, `src/pages/Story.tsx` |
| Boarding aligned with the real service: gliders stay in their own cage, no "cage use" fee, bird room kept | `src/data/content.ts`, `src/pages/Boarding.tsx` |
| Story press wall: pantry, meatballs and a real nail-trim frame | `src/pages/Story.tsx` (press array) |
| Full visual revamp: light rose "Blush" design system (blush surfaces, plum ink, rose accents), Fraunces/Inter pairing, rebuilt motion, marquee + stats band on home | `src/styles.css`, `src/pages.css` (replaced `editorial.css`) |
| Removed the photo-credit paragraph from the footer | `src/components/Layout.tsx` |
| Quick booking panel (date, time, service, notes → WhatsApp) | `src/components/QuickBook.tsx`, mounted in `Layout.tsx` |
| Header "Book a slot" now opens the panel instead of navigating | `Layout.tsx` (button + `onBook`) |
| Home hero and closing CTA open the same panel | `src/pages/Home.tsx` (`openQuickBook()`) |
| Chapter rail with active-section tracking | `src/components/ChapterRail.tsx`, `editorial.css` |
| Desktop scroll-snap, one section per screen (capped at 980px tall) | `editorial.css` |
| Stronger reveal variants (`zoom`, `blur`) | `src/components/Reveal.tsx`, `editorial.css`, `styles.css` |
| Section jumps verified against snap (Chrome cancels smooth scroll while snapping) | `src/lib/hooks.ts` (`scrollToId`) |
| Earlier fixes: hotel-teaser text contrast, Pages subpath images, broken page links | commits `4c047a5`, `d55b06a`, `7ee3b02` |

### Gotchas discovered while building this (save yourself the hour)

1. **`position: fixed` inside `<main class="page">` is not viewport-fixed.** The route transition keeps
   an animated `transform` on `.page`, which makes it the containing block. The chapter rail is
   rendered with `createPortal(..., document.body)` for this reason.
2. **Chrome cancels `scrollTo({ behavior: 'smooth' })` while CSS scroll-snap is active.** `scrollToId`
   now jumps with `behavior: 'instant'` whenever the document has a snap type.
3. **The dev server exits on a JSX syntax error** and keeps the last broken bundle; if clicking
   suddenly stops working, check the terminal before debugging React.
4. **A background tab produces no frames**, so anything driven by `rAF` / `IntersectionObserver`
   (reveals, rail tracking) looks frozen. Test in a visible window.
5. **Never hard-code `/images/...`** — use `asset()` from `src/lib/asset.ts` or photos 404 on Pages.

---

## 3. To-do (prioritised)

### P1 — before the next round of promotion

- [ ] **Real availability.** The booking form records a preferred date and time but nothing checks
      whether that slot is free; two people can request the same one. Options: a Google Calendar /
      Cal.com embed, or a tiny serverless endpoint that returns blocked days. Until then the panel
      copy ("we confirm on WhatsApp") is the only safety net.
- [ ] **Persist and share the booking draft.** Refresh loses everything, and the quick panel and
      `/book` keep separate state. Move the form into one shared hook + `sessionStorage`, and let the
      service cards open the panel with their service preselected (`/book?service=boarding` already
      does this for boarding only).
- [ ] **Phone field quality.** Only a ≥ 8 digit check runs, and what the visitor types is sent
      verbatim. Add a `+60` prefix/format and a friendlier error.
- [ ] **Focus handling in the panel.** Escape and scroll lock exist, but focus is not trapped inside
      the dialog and is not returned to the button that opened it. Matters for keyboard and screen
      reader users.

### P2 — polish and parity

- [ ] **Mobile section navigation.** The chapter rail is hidden below 1180px and snap is off below
      981px, so phones only get free scrolling. Consider a compact "chapter chip" or a bottom pill
      that opens the same 10-section list.
- [ ] **Tall sections.** At 1440×900, Care (~1334px), A visit (~1300px) and Pantry (~1315px) are
      taller than one screen, so "one section per screen" is approximate there and centring can leave
      a large gap under the heading. Either accept it or split those sections.
- [ ] **`og:image` hardcodes** `https://heejh-ch.github.io/MyGliderStories-Website/images/og-image.jpg`
      in `index.html`. Breaks on a custom domain or a repo rename; make it configurable.
- [ ] **Responsive images.** `sharp` is a devDependency but nothing generates `srcset`; the studio
      photos ship at full size. Generate 2–3 widths per photo and reference them.
- [ ] **Pantry depth.** There is no cart — every product ends in WhatsApp. A lightweight
      "order list" (add items, send one combined message) would cut a lot of typing for customers.

### P3 — engineering hygiene

- [ ] **No tests, no linter, no CI check.** CI only builds. Add ESLint + Prettier, a `typecheck` job,
      and 3–4 Playwright smoke tests: routes render, booking message contains the chosen date/time,
      modal closes on Escape, hard refresh on `/#/pantry` works.
- [ ] **Analytics.** Nothing measures which sections or services people look at; a privacy-friendly
      pageview/scroll metric would settle the "is the rail used?" question.
- [ ] **Content freshness.** Testimonials and FAQ copy are static in `content.ts`; add a short
      quarterly review so prices (`RM 15` grooming, `RM 18` boarding/night, pantry from `RM 18`) stay
      correct.

---

## 4. Known bugs / rough edges

| # | Issue | Impact | Repro / location |
| --- | --- | --- | --- |
| 1 | No availability check on date/time | Two bookings can request the same slot; the studio sorts it out on WhatsApp | `QuickBook.tsx`, `Book.tsx` |
| 2 | Booking draft is lost on refresh; two forms don't share state | Retyping; a visit to `/book` starts empty | both booking components |
| 3 | Number typed with spaces/leading 0 is sent as typed | Studio has to re-ask | `message` builder in both files |
| 4 | No focus trap / focus return in the panel | Keyboard users can tab behind the dialog | `QuickBook.tsx` |
| 5 | Reveals can stay hidden if the tab is backgrounded on load | Cosmetic only; visible tab is fine | `Reveal.tsx`, `ChapterRail.tsx` |
| 6 | Tall sections exceed one screen (see P2) | Page is free-scrolling now, so there is no snap point to fight | `styles.css` |
| 7 | `og:image` points at the GitHub Pages URL | Broken preview card on a custom domain | `index.html` |
| 8 | Chapter rail exists only ≥ 1180px | No section index on tablets/phones | `ChapterRail.tsx`, `editorial.css` |
| 9 | No error boundary | A render error blanks the whole app | `src/main.tsx` |

---

## 5. Open questions for the studio

1. Should booking show **real open slots** (and block taken ones), or stay "request a time"?
2. Is WhatsApp the only channel you want, or should requests also arrive by email?
3. Pantry: pickup only, or delivery with a fee/area limit?
4. Do you want a simple admin view (today's bookings, weight log per glider), or is WhatsApp enough?
5. Custom domain planned? That changes the `og:image` and `404.html` assumptions.

---

## 6. Working agreements

- Run `bun run build` before pushing — it is type-check + bundle, exactly what CI does.
- Content edits belong in `src/data/content.ts`, not in page components.
- Never introduce AI-generated animal or food imagery; use the studio's own photos.
- Do not put the same photo on a page twice.
- Keep every route refresh-safe (hash routes; unknown paths go through `public/404.html`).
- Commit messages describe the *why*; deploy happens on push to `main`, so a push is a release.
