# Brutalist Developer Portfolio

A dark, brutalist-editorial single-page developer portfolio. Built with
**Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**,
**GSAP + ScrollTrigger**, **Lenis**, and **lucide-react**. Responsive, accessible,
and animated with respect for `prefers-reduced-motion`.

![Stack](https://img.shields.io/badge/Next.js-15-000?style=flat-square)
![Stack](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square)
![Stack](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square)

## Quick start

```bash
npm install
npx playwright install chromium   # one-time: browser for screenshots
npm run dev                       # http://localhost:3000
```

Other scripts:

```bash
npm run build            # production build
npm run start            # serve the production build
npm run lint             # next lint
npm run shoot-previews   # capture real screenshots of each project's live site
```

## Sections

Sticky header · Hero · Scrolling display band · About + tech stack ·
**Featured work (pinned, scroll-driven, with real site screenshots)** ·
Recognition & milestones · Testimonials · Contact (with copy-email) · Footer.
Plus a persistent right-edge social rail and a playful bottom-corner live-clock
widget, and page-wide smooth/inertia scrolling (Lenis).

---

## Editing content

**Almost everything lives in [`lib/data.ts`](lib/data.ts)** — plain data, no JSX.

| What | Where in `lib/data.ts` |
| --- | --- |
| Name, role, location, year, status, email | `profile` |
| Hero headline / tags / scrolling band words | `profile.headline`, `profile.heroTags`, `profile.band` |
| Bio paragraphs | `about` |
| Tech stack groups | `stack` |
| Projects (the featured-work list) | `projects` |
| Milestones / recognition cards | `milestones` |
| Testimonials | `testimonials` |
| Social links | `socials` |
| Nav items | `nav` |

### Add a project

Append an object to the `projects` array. Then run `npm run shoot-previews` to
capture its screenshot — that's it, no other file to touch:

```ts
{
  index: "06",                          // shown as the list number
  title: "Project Name",
  slug: "project-name",                 // → public/previews/project-name.png
  blurb: "One-line description.",
  tags: ["Next.js", "Postgres"],
  year: "2026",
  href: "https://my-project.vercel.app/", // LIVE url — screenshot source + link-out
  sourceHref: "https://github.com/user/project", // optional public source code
  kind: "web",                          // "desktop" links to its repository
  shot: "/previews/project-name.png",     // screenshot path (matches the slug)
  image: "https://…",                     // fallback used until a shot is captured
  accentLabel: "Realtime",                // small chip over the preview
}
```

The pinned sequence and the mobile/fallback grid both update automatically.
For desktop projects, add a screenshot manually at `shot`; the capture script
only visits web projects. Run `npm run make-reel` after changing the selection
or its screenshots so the showreel matches the featured work.

The résumé preview and all download links use `profile.resumeUrl` and
`profile.resumeFileName`. The current PDF is `public/Abueg_Resume.pdf`.

### Real project previews (the screenshot script)

Previews are **real screenshots of each project's live landing page**, not stock
images. They're captured by [`scripts/shoot-previews.mts`](scripts/shoot-previews.mts)
with a headless Chromium (Playwright) at a consistent **1440×900** viewport, optimized
with `sharp`, and written to `public/previews/<slug>.png`.

```bash
npm run shoot-previews                # capture all web projects
npm run shoot-previews -- photo-studio # only matching slugs/titles
```

- URLs are read straight from `lib/data.ts`, so you never maintain them twice.
- Failures (timeout, site down) are logged and skipped — that project keeps showing
  its `image` fallback until a capture succeeds. Re-run anytime a site changes.
- Requires the Chromium browser once: `npx playwright install chromium`.

### How the projects section works

On desktop (fine pointer + motion allowed), the section is **pinned and scroll-driven**
via **GSAP ScrollTrigger** (`pin: true`, `scrub: true`): it sticks to the viewport and
the page won't advance until you've scrolled through every project. Each one slides and
fades in; a `01 / 05` counter and a top progress bar track your position; then it unpins
and normal scrolling resumes. Page-wide **smooth/inertia scrolling** comes from **Lenis**
([`components/SmoothScroll.tsx`](components/SmoothScroll.tsx)), wired into GSAP's ticker
and `ScrollTrigger.update` so the two never fight.

On **touch devices**, **narrow screens**, and whenever the visitor has **reduced motion**
enabled, the pin and Lenis are **disabled** — the section falls back to a normal stacked,
scrollable grid of cards that link to each live app (no scroll-jacking, keyboard-safe). A
visually-hidden list of the projects is always present for assistive tech.

### Add a milestone

Append to `milestones`. The `icon` field accepts `"Award" | "Star" | "Rocket" | "Mic"`
(mapped to lucide icons in [`components/Recognition.tsx`](components/Recognition.tsx)).

---

## Swapping fonts

Fonts are loaded with `next/font/google` in [`app/layout.tsx`](app/layout.tsx) and
exposed as CSS variables (`--font-display`, `--font-mono`, `--font-sans`).

1. Import a different font from `next/font/google` and keep the same `variable` name:

   ```ts
   import { Archivo_Black } from "next/font/google";
   const display = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-display" });
   ```

2. That's it — every heading uses `--font-display` via the `.display` class and the
   Tailwind `font-display` utility.

Defaults: **Anton** (display), **JetBrains Mono** (labels/metadata), **Sora** (body).

---

## Changing colors

All colors are CSS variables defined in [`app/globals.css`](app/globals.css) under
`:root` (dark) and `.light` (light theme). Tailwind maps them to semantic names in
[`tailwind.config.ts`](tailwind.config.ts) — `ink`, `paper`, `accent`, `line`.

Colors are stored as space-separated **RGB channels** (so Tailwind opacity modifiers
like `bg-ink/80` work):

```css
:root {
  --bg: 10 10 10;          /* page background  → bg-ink */
  --fg: 250 250 250;       /* text             → text-paper */
  --accent: 129 140 248;   /* accent           → text-accent / bg-accent */
  --line: rgba(250,250,250,.10); /* hairlines/borders */
}
```

Change a variable once and it propagates everywhere. The header theme toggle adds/removes
the `.light` class and persists the choice in `localStorage`.

---

## Accessibility & motion

- Semantic landmarks (`header`/`main`/`footer`/`nav`), a skip link, and visible
  focus rings (`.focusable`).
- Keyboard-operable menu and project links; the pinned section never traps the
  keyboard (its visual track is `aria-hidden`, backed by a real link list).
- The pinned scroll-jacking, GSAP animations, and Lenis smooth-scroll all switch
  off for `prefers-reduced-motion`, touch devices, and narrow screens — those get a
  plain, natively-scrollable stacked grid.

## Project structure

```
app/
  layout.tsx      fonts, metadata, theme bootstrap
  page.tsx        section composition (+ <SmoothScroll/>)
  globals.css     design tokens + utilities + Lenis styles
components/        one file per section + shared UI
  FeaturedWork.tsx  pinned GSAP scrollytelling + static fallback
  SmoothScroll.tsx  Lenis ↔ GSAP ticker/ScrollTrigger integration
lib/data.ts       ALL editable content
scripts/
  shoot-previews.mts  headless screenshot capture (npm run shoot-previews)
public/
  previews/       captured project screenshots (<slug>.png)
  ranniel.jpg     hero portrait
```

## Hero photo

The hero portrait is a **local image** at `public/ranniel.jpg`. To change it, drop a new
file at that path (portrait orientation works best — it's shown in a 4∶5 frame, top-aligned).
The reference lives in [`components/Hero.tsx`](components/Hero.tsx) (`src="/ranniel.jpg"`).
Local files in `/public` need no `next.config.mjs` host entry.

## Notes

- Project previews are **real local screenshots** in `public/previews/` (captured by
  `npm run shoot-previews`). Each project also keeps an Unsplash `image` as a fallback
  for before a screenshot exists or if a capture fails; those remote hosts are allowed in
  [`next.config.mjs`](next.config.mjs).
- Testimonials are placeholders — replace the quotes/names in `lib/data.ts` when you have
  real ones.
