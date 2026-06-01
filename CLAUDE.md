# CLAUDE.md

Guidance for Claude Code (and humans) working in this repository.

## What this is

A dark, brutalist-editorial **single-page developer portfolio** built to the spec in
[PROMPT.md](PROMPT.md). The runnable app lives in [portfolio-brutalist/](portfolio-brutalist/).

## Tech stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animation
- **lucide-react** for icons
- Google fonts via `next/font` (Anton for display, JetBrains Mono for labels, Inter for body)

## Getting started

```bash
cd portfolio-brutalist
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things live

- `portfolio-brutalist/app/` — App Router entry (`layout.tsx`, `page.tsx`, `globals.css`)
- `portfolio-brutalist/components/` — one file per section + shared UI (rail, clock, toggle)
- `portfolio-brutalist/lib/data.ts` — **all editable content** (name, bio, projects,
  milestones, testimonials, social links). Edit this to make the site yours.
- `portfolio-brutalist/public/` — placeholder images/SVGs

## Editing content

Almost everything you'd want to change is in `lib/data.ts`. To swap fonts or the color
palette, see the design tokens in `app/globals.css` and the `next/font` setup in
`app/layout.tsx`. The project README has full instructions.

## Conventions

- Keep the design tokens centralized — don't hardcode hex colors in components; use the
  Tailwind theme / CSS variables.
- All motion must respect `prefers-reduced-motion`.
- Mono micro-labels are uppercase with wide letter-spacing.
- Placeholder content only — do not copy text, images, or names from real sites.
