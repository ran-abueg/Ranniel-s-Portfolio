/* ============================================================
   CONTENT — edit everything about the portfolio here.
   No JSX, no styling: just data. Swap freely.
   ============================================================ */

export const profile = {
  name: "Alex Rivera",
  firstName: "Alex",
  lastName: "Rivera",
  role: "Software Developer",
  // Two-line hero headline; each entry is a line.
  headline: ["Software", "Developer"],
  location: "Lisbon, PT",
  year: "2026",
  status: "Open for work",
  email: "hello@alexrivera.dev",
  metaDescription:
    "Alex Rivera — full-stack software developer crafting fast, accessible web products with React, TypeScript and Next.js.",
  // Short hero tagline tags
  heroTags: ["Full-Stack", "TypeScript", "Next.js", "Systems & UI"],
  // Big scrolling display band words
  band: ["Web Dev", "& Apps", "UI", "& Systems"],
};

export const about = {
  lead: "I build software at the seam between engineering and design.",
  paragraphs: [
    "I'm a full-stack developer with seven years spent shipping products that have to feel as good as they perform — from real-time dashboards to design systems used by dozens of engineers.",
    "My work lives in the details: a 60fps interaction, an API that's a pleasure to consume, a component that survives three redesigns. I care about accessibility, type safety, and code that the next person can actually read.",
    "Currently freelancing and open to senior product-engineering roles. Always happy to talk shop over coffee or a long async thread.",
  ],
};

export type StackGroup = {
  label: string;
  items: string[];
};

export const stack: StackGroup[] = [
  {
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
  },
  {
    label: "Backend",
    items: ["Node.js", "tRPC", "GraphQL", "Go", "REST"],
  },
  {
    label: "Database",
    items: ["PostgreSQL", "Prisma", "Redis", "SQLite"],
  },
  {
    label: "Tools",
    items: ["Docker", "AWS", "Vercel", "Figma", "Playwright"],
  },
];

export type Project = {
  index: string;
  title: string;
  blurb: string;
  tags: string[];
  year: string;
  href: string;
  // Image used in the laptop preview. Replace with /public assets if you like.
  image: string;
  accentLabel: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Helmsman",
    blurb:
      "A real-time fleet-ops dashboard rendering 50k live data points without dropping a frame.",
    tags: ["Next.js", "WebSockets", "D3", "PostgreSQL"],
    year: "2025",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "Realtime",
  },
  {
    index: "02",
    title: "Paperdraft",
    blurb:
      "Collaborative writing app with offline-first sync and conflict-free editing for teams.",
    tags: ["React", "CRDT", "Rust/WASM", "Tauri"],
    year: "2024",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "Editor",
  },
  {
    index: "03",
    title: "Northbeam UI",
    blurb:
      "An accessible, themeable component library and design-token pipeline used across 12 teams.",
    tags: ["TypeScript", "Radix", "Style Dictionary", "Storybook"],
    year: "2024",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "Design Sys",
  },
  {
    index: "04",
    title: "Tidepool",
    blurb:
      "A serverless analytics engine that turns raw events into dashboards in under a second.",
    tags: ["Go", "ClickHouse", "AWS Lambda", "gRPC"],
    year: "2023",
    href: "#",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "Analytics",
  },
];

export type Milestone = {
  year: string;
  category: string;
  title: string;
  description: string;
  // lucide-react icon name
  icon: "Award" | "Star" | "Rocket" | "Mic";
};

export const milestones: Milestone[] = [
  {
    year: "2025",
    category: "Award",
    title: "Frontend Guild — Craft Award",
    description:
      "Recognized for the Helmsman rendering pipeline and its open-sourced virtualization core.",
    icon: "Award",
  },
  {
    year: "2024",
    category: "Open Source",
    title: "10k★ on Northbeam UI",
    description:
      "Component library crossed ten thousand stars and 200+ contributors in eighteen months.",
    icon: "Star",
  },
  {
    year: "2024",
    category: "Launch",
    title: "Paperdraft Public Beta",
    description:
      "Shipped offline-first collaborative editing to 30,000 early users with zero data-loss incidents.",
    icon: "Rocket",
  },
  {
    year: "2023",
    category: "Speaking",
    title: "Keynote — RenderConf",
    description:
      "Talked to 1,200 engineers about building interfaces that stay at 60fps under real load.",
    icon: "Mic",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Alex is the rare engineer who treats design constraints as first-class requirements. The work shipped early and felt twice as expensive as our budget.",
    name: "Dana Okafor",
    title: "VP Product, Meridian",
  },
  {
    quote:
      "We handed over a vague brief and got back a system, not a screen. Our whole team builds faster because of the foundations Alex laid.",
    name: "Marco Belli",
    title: "Eng Lead, Northwind",
  },
  {
    quote:
      "Fast, thoughtful, and genuinely kind in code review. The kind of teammate who raises the whole room's standards.",
    name: "Priya Nair",
    title: "Staff Engineer, Cobalt",
  },
];

export const socials = [
  { label: "GitHub", short: "GH", href: "https://github.com" },
  { label: "LinkedIn", short: "IN", href: "https://linkedin.com" },
  { label: "X", short: "X", href: "https://x.com" },
  { label: "Instagram", short: "IG", href: "https://instagram.com" },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];
