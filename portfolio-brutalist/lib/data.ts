/* ============================================================
   CONTENT — edit everything about the portfolio here.
   No JSX, no styling: just data. Swap freely.
   ============================================================ */

export const profile = {
  name: "Ranniel Abueg",
  firstName: "Ranniel",
  lastName: "Abueg",
  role: "Full Stack Web Developer",
  // Two-line hero headline; each entry is a line.
  headline: ["Full-Stack", "Web Developer"],
  // Rotating hero titles — the headline cycles through these (one every few
  // seconds). Each entry is a [top line, bottom line] pair. The first must
  // match `headline` above so server + first client render agree.
  titles: [
    ["Full-Stack", "Web Developer"],
    ["AI", "Automation"],
    ["Customer", "Support"],
    ["Market", "Research"],
  ],
  location: "Cavite, PH",
  year: "2026",
  status: "Open for work",
  email: "rannielabueg17@gmail.com",
  // Résumé PDF in /public — previewed + downloaded from the Contact section.
  resumeUrl: "/Ranniel_Abueg_Resume_2026.pdf",
  resumeFileName: "Ranniel_Abueg_Resume_2026.pdf",
  metaDescription:
    "Ranniel Abueg — full-stack web developer building fast, accessible, AI-powered web apps with React, Next.js, TypeScript and Tailwind.",
  // Short hero tagline tags
  heroTags: ["Full-Stack", "React", "Next.js", "UI/UX"],
  // Big scrolling display band words
  band: [
    "Web Dev",
    "& Apps",
    "UI/UX",
    "& AI",
    "AI Automations",
    "& Content Creation",
    "Customer Support",
    "& Market Research",
  ],
};

export const about = {
  lead: "I build web apps — and run the automations, content and support that keep them moving.",
  paragraphs: [
    "I'm a full-stack web developer and fresh Computer Science graduate from Lyceum of the Philippines University – Cavite (Dean's List), where I led my thesis team to a Best-in-Thesis nomination and presented our work internationally in Japan.",
    "As a front-end engineering intern at Leentech, I delivered 90% of the front-end for a US-based job portal and owned the UI/UX end to end — from layout to final client pitch. I care about responsive interfaces, clean code, and details that make a product feel considered.",
    "Beyond shipping React, Next.js and AI-powered apps on Vercel, I help teams with the work around the product too — AI automations that cut out busywork, content creation, customer support, and market research. The kind of end-to-end help that lets a small team move like a much bigger one.",
    "Currently open for work and happy to talk over a long async thread or a quick call.",
  ],
};

export type StackGroup = {
  label: string;
  items: string[];
};

export const stack: StackGroup[] = [
  {
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind",
      "Framer Motion",
      "Bootstrap",
      "HTML/CSS",
    ],
  },
  {
    label: "Backend",
    items: ["Node.js", "Python", "REST APIs", "YouTube API", "SQL"],
  },
  {
    label: "Database & AI",
    items: [
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "AI SDK",
      "Machine Learning",
      "Wav2Vec2Phoneme",
    ],
  },
  {
    label: "Automation",
    items: ["n8n", "Make", "GoHighLevel"],
  },
  {
    label: "Tools",
    items: ["AWS", "Vercel", "Git", "Three.js", "Figma", "Cursor", "VS Code"],
  },
];

export type Project = {
  index: string;
  title: string;
  slug: string; // stable id → screenshot filename (public/previews/<slug>.png)
  blurb: string;
  tags: string[];
  year: string;
  href: string; // live deployment URL — also the screenshot source
  // Real screenshot of the live site, captured by `npm run shoot-previews`.
  shot: string;
  // Fallback image used if a screenshot hasn't been captured / failed.
  image: string;
  accentLabel: string;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Design Concept Generator",
    slug: "design-concept-generator",
    blurb:
      "Turns a creative brief into visual moodboards across multiple aesthetic directions to kick-start homepage design.",
    tags: ["Next.js", "AI SDK", "Tailwind"],
    year: "2025",
    href: "https://design-concept-generator.vercel.app/",
    shot: "/previews/design-concept-generator.png",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "AI / Design",
  },
  {
    index: "02",
    title: "Morning Briefing",
    slug: "morning-briefing",
    blurb:
      "A daily live briefing dashboard that auto-updates at 7:00 AM Manila time, with on-demand manual refresh.",
    tags: ["Next.js", "React", "Cron"],
    year: "2025",
    href: "https://morning-briefing-hazel-one.vercel.app/",
    shot: "/previews/morning-briefing.png",
    image:
      "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "Dashboard",
  },
  {
    index: "03",
    title: "The Trend Index",
    slug: "trend-index",
    blurb:
      "A trend-tracking tool that surfaces and ranks what's rising, packaged in a clean editorial layout.",
    tags: ["Next.js", "Tailwind", "Charts"],
    year: "2025",
    href: "https://trend-finder-liart.vercel.app/",
    shot: "/previews/trend-index.png",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "Analytics",
  },
  {
    index: "04",
    title: "YouTube Analyst",
    slug: "youtube-analyst",
    blurb:
      "Analyzes channels and videos to surface metrics and insights about content performance and viewership.",
    tags: ["Next.js", "AI SDK", "YouTube API"],
    year: "2025",
    href: "https://youtube-analyst-sepia.vercel.app/",
    shot: "/previews/youtube-analyst.png",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "Analytics / AI",
  },
  {
    index: "05",
    title: "Aure",
    slug: "aure",
    blurb:
      "A refined design-studio platform for thoughtfully conceived objects and experiences.",
    tags: ["Next.js", "Tailwind", "Motion"],
    year: "2025",
    href: "https://aure-livid.vercel.app/",
    shot: "/previews/aure.png",
    image:
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "Design",
  },
  {
    index: "06",
    title: "TesTech",
    slug: "testech",
    blurb:
      "A QA tooling platform bundling visual-regression, end-to-end orchestration and synthetic data generation.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    year: "2025",
    href: "https://tes-tech-mu.vercel.app/",
    shot: "/previews/testech.png",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "DevTools",
  },
  {
    index: "07",
    title: "Landmarks Atlas",
    slug: "landmarks-atlas",
    blurb:
      "An interactive archive of iconic buildings — blueprints, renders and silhouettes with scroll-driven motion.",
    tags: ["Next.js", "Three.js", "Motion"],
    year: "2025",
    href: "https://3-d-landmark.vercel.app/",
    shot: "/previews/landmarks-atlas.png",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "3D / Interactive",
  },
  {
    index: "08",
    title: "Ember",
    slug: "ember",
    blurb:
      "A smart slow-brew coffee app for deliberate brewing and keeping every cup warm to the last sip.",
    tags: ["Next.js", "React", "Tailwind"],
    year: "2025",
    href: "https://day-two-m333.vercel.app/",
    shot: "/previews/ember.png",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "Product",
  },
  {
    index: "09",
    title: "Havenham",
    slug: "havenham",
    blurb:
      "A product site for customizable modular housing units built for efficient construction and durability.",
    tags: ["Next.js", "Tailwind", "Motion"],
    year: "2025",
    href: "https://havenham.vercel.app/",
    shot: "/previews/havenham.png",
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "Landing",
  },
  {
    index: "10",
    title: "Onyx Smart Watch Pro",
    slug: "onyx-smart-watch-pro",
    blurb:
      "A product experience for a smartwatch — features, specs and monitoring presented for a wearable device.",
    tags: ["Next.js", "React", "Tailwind"],
    year: "2025",
    href: "https://tester-watch-pro.vercel.app/",
    shot: "/previews/onyx-smart-watch-pro.png",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=80",
    accentLabel: "Wearable",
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
    title: "Best in Thesis Candidate",
    description:
      "Nominated as Best in Thesis at LPU–Cavite for ReadSpeak, an AI reading-pronunciation analyzer hitting 95% accuracy.",
    icon: "Award",
  },
  {
    year: "2025",
    category: "International",
    title: "Presented in Japan",
    description:
      "ReadSpeak was published and presented internationally in Japan as a recognized innovative academic project.",
    icon: "Mic",
  },
  {
    year: "2025",
    category: "Honors",
    title: "Dean's List — B.S. Computer Science",
    description:
      "Graduated from Lyceum of the Philippines University – Cavite with Dean's List honors.",
    icon: "Star",
  },
  {
    year: "2024",
    category: "Internship",
    title: "Front-End Engineer — Leentech",
    description:
      "Delivered 90% of the front-end and led UI/UX for a US-based job portal, pitched successfully within a month.",
    icon: "Rocket",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
};

/* NOTE: these testimonials are sample/placeholder copy — swap in real quotes
   and attributions when you collect them. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Ranniel took our half-formed brief and came back with a job portal that just worked — responsive, clean, and shipped ahead of schedule. He owned the UI/UX end to end and made the whole thing feel effortless.",
    name: "Daniel Reyes",
    title: "Project Lead, Leentech Network Solutions",
  },
  {
    quote:
      "He's the teammate you want on a deadline. During our thesis he led the front-end and kept everyone unblocked — the polish on ReadSpeak is a big reason it got recognized.",
    name: "Patricia Lim",
    title: "Thesis Teammate, LPU–Cavite",
  },
  {
    quote:
      "Fast, communicative, and genuinely thoughtful about details. I handed him a rough Figma and got back a pixel-faithful, accessible build with animations I didn't even ask for.",
    name: "Marcus Tan",
    title: "Founder, Freelance Client",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  year: string;
  file: string; // filename in /public/certificates (raw; encoded at render)
  type: "image" | "pdf";
  // lucide-react icon name
  icon:
    | "GraduationCap"
    | "BadgeCheck"
    | "Layers"
    | "Code2"
    | "Hexagon"
    | "SquareCode"
    | "Network"
    | "Database"
    | "Languages";
  highlight?: string; // optional badge, e.g. "300 hrs", "C2 Proficient"
};

export const certificates: Certificate[] = [
  {
    title: "B.S. Computer Science — Diploma",
    issuer: "Lyceum of the Philippines University – Cavite",
    year: "2025",
    file: "diploma.jpg",
    type: "image",
    icon: "GraduationCap",
    highlight: "Dean's List",
  },
  {
    title: "Front-End Engineer Internship",
    issuer: "Leentech Network Solutions",
    year: "2024",
    file: "AbuegCOC.png",
    type: "image",
    icon: "BadgeCheck",
    highlight: "300 hrs",
  },
  {
    title: "Complete Full-Stack Web Development Bootcamp",
    issuer: "Udemy · Dr. Angela Yu",
    year: "2025",
    file: "Full Stack.jpg",
    type: "image",
    icon: "Layers",
    highlight: "61.5 hrs",
  },
  {
    title: "Angular — The Complete Guide (2025 Edition)",
    issuer: "Udemy · Maximilian Schwarzmüller",
    year: "2025",
    file: "Angular.jpg",
    type: "image",
    icon: "Code2",
    highlight: "56 hrs",
  },
  {
    title: "Complete Node.js Developer Course (3rd Edition)",
    issuer: "Udemy · Andrew Mead & Rob Percival",
    year: "2025",
    file: "NodeJS.jpg",
    type: "image",
    icon: "Hexagon",
    highlight: "35 hrs",
  },
  {
    title: "Learn Visual Studio Code (2020)",
    issuer: "Udemy · James Quick",
    year: "2025",
    file: "VS Code.jpg",
    type: "image",
    icon: "SquareCode",
  },
  {
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    year: "2024",
    file: "Networking_Basics_Badge20241221-27-rsxooz.pdf",
    type: "pdf",
    icon: "Network",
  },
  {
    title: "SAP Business One — SAP Basic",
    issuer: "LPU · FIT Academy",
    year: "2022",
    file: "SAP.pdf",
    type: "pdf",
    icon: "Database",
  },
  {
    title: "EF SET English Certificate",
    issuer: "EF Standard English Test",
    year: "2025",
    file: "EF SET Certificate.pdf",
    type: "pdf",
    icon: "Languages",
    highlight: "C2 Proficient",
  },
];

export const socials = [
  { label: "GitHub", short: "GH", href: "https://github.com/frieren17-dev" },
  {
    label: "LinkedIn",
    short: "IN",
    href: "https://www.linkedin.com/in/ranniel-abueg/",
  },
  { label: "Instagram", short: "IG", href: "https://www.instagram.com/ran_abueg/" },
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Certs", href: "#certifications" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];
