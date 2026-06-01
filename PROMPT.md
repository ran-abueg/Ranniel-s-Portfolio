# Build: Dark Brutalist Developer Portfolio

Build a single-page developer portfolio website inspired by a dark, brutalist-editorial
aesthetic. Use the **frontend-design** skill (and any web design / animation skills available)
to make this genuinely high-craft, not a generic template. Treat visual polish, typography,
spacing, and motion as first-class requirements.

## Tech stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- Framer Motion for animation
- lucide-react for icons
- Fully responsive, accessible (semantic HTML, keyboard nav, reduced-motion support)

## Design system
- **Background:** near-black (#0A0A0A). **Text:** off-white (#FAFAFA). 
- **Accent:** one muted indigo/periwinkle (~#6366F1 / #818CF8), used sparingly.
- **Type:** an ultra-bold condensed/grotesk display face (e.g. Anton, Archivo Expanded,
  or similar) for huge headings; a monospace (e.g. JetBrains Mono / IBM Plex Mono) for
  labels, tags, metadata, captions — all uppercase with wide letter-spacing.
- Faint grid overlay lines on dark sections; hairline 1px dividers; lots of negative space.
- Pill-shaped tag chips with subtle borders. Tiny uppercase mono micro-labels (e.g. "01 /",
  "SELECTED PROJECTS", "2026 PORTFOLIO").

## Sections (in order)
1. **Sticky header** — logo/wordmark left; right side: "open for work" status dot, a menu
   button, theme toggle. Mono styling.
2. **Hero** — giant condensed heading (e.g. "SOFTWARE / DEVELOPER"), tech tags below it,
   a portrait/feature image, and the person's NAME huge in the lower-right. Scatter mono
   micro-captions around the edges (location, "open for freelance", portfolio year).
3. **Scrolling display band** — oversized text like "WEB DEV & APP / UI & SYSTEMS" that
   moves on scroll (marquee / parallax feel).
4. **About** — bio paragraph(s) on the left; categorized tech stack on the right grouped as
   Frontend / Backend / Database / Tools, each with labeled icons.
5. **Featured Work** — heading + intro on the left; a vertical thumbnail list that controls
   a large laptop-mockup preview on the right. Each project: index (01/04), title, stack
   tags, and a screenshot. Add a scroll/click-to-switch interaction; hint text
   "click a project to open".
6. **Recognition & Milestones** — a 4-card grid; each card: year + category micro-label,
   an icon, a title, and a short description, on slightly elevated dark surfaces.
7. **Testimonials** — "What People Say" giant heading + a few quote cards.
8. **Contact** — "LET'S WORK TOGETHER" giant heading (with the last word ghosted/outlined),
   a short pitch, an email with a "copy address" button, and social links.
9. **Footer** — nav links (About/Work/Testimonials/Contact), a giant ghosted name watermark,
   back-to-top button, copyright, social icons.
- Persistent **right-edge vertical social rail** (GitHub, LinkedIn, X, Instagram, email).
- A small bottom-corner live clock and a playful toggle.

## Content
Use placeholder content for a developer named "Alex Rivera" (full-stack: React, TypeScript,
Next.js, Node, etc.) with 4 invented projects, 4 milestone cards, and 2–3 testimonials.
Make all copy easy to swap. Use placeholder image services or local /public placeholders;
do NOT copy any text, images, names, or assets from any real site.

## Quality bar
- Smooth scroll-triggered entrance animations; respect `prefers-reduced-motion`.
- Pixel-careful spacing and a clear type scale. Mobile layout must be excellent, not an
  afterthought (collapse the work split-view, stack the hero, hide/relocate the side rail).
- Run a dev server and self-review against this brief; iterate until it feels intentional
  and premium. Originality over imitation — capture the *vibe*, invent the specifics.

## Deliverables
- A runnable project (`npm install && npm run dev`).
- A README documenting how to edit content, swap fonts/colors, and add projects.