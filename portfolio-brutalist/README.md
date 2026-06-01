# Brutalist Developer Portfolio

A dark, brutalist-editorial single-page developer portfolio. Built with
**Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and
**lucide-react**. Responsive, accessible, and animated with respect for
`prefers-reduced-motion`.

![Stack](https://img.shields.io/badge/Next.js-15-000?style=flat-square)
![Stack](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square)
![Stack](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square)

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # next lint
```

## Sections

Sticky header · Hero · Scrolling display band · About + tech stack ·
Featured work (interactive laptop preview) · Recognition & milestones ·
Testimonials · Contact (with copy-email) · Footer. Plus a persistent right-edge
social rail and a playful bottom-corner live-clock widget.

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

Append an object to the `projects` array:

```ts
{
  index: "05",                 // shown as the list number
  title: "Project Name",
  blurb: "One-line description.",
  tags: ["Next.js", "Postgres"],
  year: "2026",
  href: "https://…",          // link out
  image: "https://…",         // preview screenshot (or "/my-shot.png" from /public)
  accentLabel: "Realtime",     // small chip over the preview
}
```

The featured-work split view and the mobile cards update automatically.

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

```css
:root {
  --bg: #0a0a0a;      /* page background  → bg-ink */
  --fg: #fafafa;      /* text             → text-paper */
  --accent: #818cf8;  /* accent           → text-accent / bg-accent */
  --line: rgba(250,250,250,.10); /* hairlines/borders */
}
```

Change a variable once and it propagates everywhere. The header theme toggle adds/removes
the `.light` class and persists the choice in `localStorage`.

---

## Accessibility & motion

- Semantic landmarks (`header`/`main`/`footer`/`nav`), a skip link, and visible
  focus rings (`.focusable`).
- Keyboard-operable project switcher and menu.
- All entrance animations and parallax collapse to static when the user has
  `prefers-reduced-motion` enabled.

## Project structure

```
app/
  layout.tsx      fonts, metadata, theme bootstrap
  page.tsx        section composition
  globals.css     design tokens + utilities
components/       one file per section + shared UI (rail, clock, toggle, reveal)
lib/data.ts       ALL editable content
public/           local placeholder assets
```

## Notes

- Preview images come from Unsplash via `next/image` (allowed hosts are configured in
  [`next.config.mjs`](next.config.mjs)). Swap them for files in `/public` for a fully
  offline build.
- All names, copy, and projects are invented placeholders. Replace freely.
