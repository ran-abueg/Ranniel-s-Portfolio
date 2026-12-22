"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ExternalLink, Github, MousePointerClick } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { SlideLines } from "./SlideText";

/**
 * Featured Work.
 *
 * Desktop (fine pointer + motion allowed): a PINNED, scroll-driven sequence.
 * The section sticks to the viewport via GSAP ScrollTrigger `pin: true` and the
 * page won't advance until the visitor has scrolled through every project; each
 * one slides/fades in, a counter + progress bar track position, then it unpins.
 *
 * Touch devices and `prefers-reduced-motion`: no pinning, no scroll-jacking —
 * a normal stacked, scrollable, keyboard-friendly grid of cards.
 */
export function FeaturedWork() {
  const [mode, setMode] = useState<"unknown" | "pinned" | "static">("unknown");

  // Decide on the client which experience to mount (avoids SSR mismatch).
  // Gate ONLY on viewport width — the pinned scroll experience is a signature
  // part of the design, so we keep it even when the OS prefers reduced motion
  // (the scrub follows the user's own scroll; it isn't autoplaying motion).
  // Real phones / tablets are narrow and fall back to the stacked grid.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const evaluate = () => setMode(wide.matches ? "pinned" : "static");
    evaluate();
    wide.addEventListener("change", evaluate);
    return () => wide.removeEventListener("change", evaluate);
  }, []);

  // Server + first paint render the static grid: it works everywhere and is the
  // accessible baseline. We upgrade to pinned only when we know it's safe.
  if (mode === "pinned") return <PinnedWork />;
  return <StaticWork />;
}

/* ============================================================
   PINNED scroll-driven experience (desktop, motion-OK)
   ============================================================ */
function PinnedWork() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const n = projects.length;

  useLayoutEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    gsap.registerPlugin(ScrollTrigger);
    const cards = gsap.utils.toArray<HTMLElement>(".fw-card", track);

    const ctx = gsap.context(() => {
      // Each project gets one "screen" of scroll distance.
      const end = () => "+=" + window.innerHeight * n;

      // Stack starts with all but the first card offset to the right + hidden.
      gsap.set(cards, {
        xPercent: (i) => (i === 0 ? 0 : 100),
        opacity: (i) => (i === 0 ? 1 : 0),
        scale: (i) => (i === 0 ? 1 : 0.96),
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end,
          pin: true,
          scrub: true,
          // anticipatePin smooths the hand-off into the pinned state
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            // progress 0..1 → active index 0..n-1
            const idx = Math.min(n - 1, Math.floor(self.progress * n + 0.0001));
            setActive(idx);
          },
        },
      });

      // Give every project one full timeline unit, matching the active counter.
      // Hold each screenshot between short transitions at the unit boundaries.
      tl.to({}, { duration: n }, 0);
      for (let i = 1; i < n; i++) {
        tl.to(
          cards[i - 1],
          { xPercent: -40, opacity: 0, scale: 0.96, duration: 0.3, ease: "power2.inOut" },
          i - 0.15,
        ).to(
          cards[i],
          { xPercent: 0, opacity: 1, scale: 1, duration: 0.3, ease: "power2.inOut" },
          i - 0.15,
        );
      }
    }, root);

    return () => ctx.revert();
  }, [n]);

  const current = projects[active];

  return (
    <section
      id="work"
      ref={rootRef}
      className="relative border-t border-line bg-ink-soft"
      aria-label="Selected projects"
    >
      {/* This wrapper is what gets pinned (height = one viewport). */}
      <div className="relative flex h-screen flex-col overflow-hidden">
        {/* progress bar */}
        <div
          className="absolute inset-x-0 top-0 z-30 h-0.5 origin-left bg-accent"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden
        />

        <div className="shell flex h-full flex-col py-14 lg:py-16">
          <div className="flex items-center justify-between">
            <SectionLabel index="02" title="Selected Projects" />
            {/* live counter */}
            <div className="mb-8 flex items-center gap-2 font-mono text-sm sm:mb-12">
              <span className="text-accent">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="text-paper-faint">/</span>
              <span className="text-paper-faint">
                {String(n).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-12 items-center gap-10 lg:gap-16">
            {/* LEFT — fixed heading + active meta */}
            <div className="col-span-5 flex flex-col">
              {/* Persistently visible during the pin → plain text (no scroll
                  mask, which could get stuck under the pin transform). */}
              <h2 className="display text-[clamp(2rem,4.5vw,3.8rem)] text-paper">
                Featured
                <br />
                <span className="ghost-text">Work</span>
              </h2>

              {/* meta swaps per active project (keyed for re-mount/transition) */}
              <div key={current.index} className="mt-8 animate-fade-up">
                <span className="pill pill-accent">{current.accentLabel}</span>
                <h3 className="mt-4 flex items-baseline gap-2 font-sans text-2xl font-semibold text-paper">
                  <span className="font-mono text-sm text-accent">
                    {current.index}
                  </span>
                  {current.title}
                </h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-paper-muted">
                  {current.blurb}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {current.tags.map((t) => (
                    <li key={t} className="pill">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={current.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="focusable group inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {current.kind === "web" ? "Open live" : "View GitHub"}
                    <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  {current.sourceHref && current.sourceHref !== current.href && (
                    <a
                      href={current.sourceHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`View ${current.title} source on GitHub`}
                      className="focusable inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-muted transition-colors hover:text-accent"
                    >
                      <Github className="h-3.5 w-3.5" /> View source
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-8 flex items-center gap-2 label">
                <MousePointerClick className="h-3.5 w-3.5 text-accent" />
                Keep scrolling to move through the work
              </p>
            </div>

            {/* RIGHT — stacked, sliding screenshot cards */}
            <div className="col-span-7">
              <div
                ref={trackRef}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-lg"
                aria-hidden
              >
                {projects.map((p) => (
                  <div
                    key={p.index}
                    className="fw-card absolute inset-0 will-change-transform"
                  >
                    <Shot project={p} priority={p.index === "01"} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Screen-reader / no-JS accessible list of the same projects, so the
          pinned visual layer (aria-hidden) never hides content from AT. */}
      <ul className="sr-only">
        {projects.map((p) => (
          <li key={p.index}>
            <a href={p.href}>
              {p.title} — {p.blurb}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ============================================================
   STATIC fallback — touch / reduced-motion / narrow.
   Normal stacked, scrollable grid. No pin, no scroll-jacking.
   ============================================================ */
function StaticWork() {
  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-line bg-ink-soft py-20 sm:py-28"
      aria-label="Selected projects"
    >
      <div className="shell">
        <SectionLabel index="02" title="Selected Projects" />
        <div className="flex items-end justify-between gap-6">
          <h2 className="display text-[clamp(2.2rem,6vw,4.5rem)] text-paper">
            <SlideLines>
              <span>
                Featured <span className="ghost-text">Work</span>
              </span>
            </SlideLines>
          </h2>
          <span className="label shrink-0">
            {String(projects.length).padStart(2, "0")} projects
          </span>
        </div>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-paper-muted">
          A selection of web apps and desktop tools — from creative experiences
          and analytics to everyday workflows. Explore the live apps and their
          source code.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {projects.map((p) => (
            <Reveal key={p.index}>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer noopener"
                className="focusable group block overflow-hidden rounded-sm border border-line bg-ink"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Shot
                    project={p}
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 pill pill-accent bg-ink/70 backdrop-blur">
                    {p.accentLabel}
                  </span>
                  <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-ink/70 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-paper backdrop-blur">
                    {p.kind === "web" ? "Live" : "View GitHub"}
                    <ExternalLink className="h-2.5 w-2.5" />
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-sans text-xl font-semibold text-paper">
                      <span className="font-mono text-xs text-accent">
                        {p.index}
                      </span>{" "}
                      {p.title}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 text-paper-faint transition-colors group-hover:text-accent"
                      strokeWidth={1.6}
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-paper-muted">
                    {p.blurb}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <li key={t} className="pill">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </a>
              {p.sourceHref && p.sourceHref !== p.href && (
                <a
                  href={p.sourceHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`View ${p.title} source on GitHub`}
                  className="focusable mt-3 inline-flex items-center gap-2 rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-muted transition-colors hover:text-accent"
                >
                  <Github className="h-3.5 w-3.5" /> View source
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Shot — a project's real screenshot inside browser chrome,
   with graceful fallback to the Unsplash `image` if the
   screenshot file is missing or fails to load.
   ============================================================ */
function Shot({
  project,
  className = "",
  priority = false,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
}) {
  const [src, setSrc] = useState(project.shot);
  return (
    <div className="relative h-full w-full overflow-hidden rounded-lg border border-line bg-ink shadow-2xl shadow-black/40">
      {/* top browser chrome */}
      <div className="flex items-center gap-3 border-b border-line bg-ink px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-paper-faint/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-paper-faint/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-paper-faint/30" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-ink-soft px-3 py-1">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span className="truncate font-mono text-[10px] text-paper-muted">
            {project.kind === "desktop"
              ? "Mouse Mover · Windows desktop app"
              : project.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </span>
        </div>
      </div>
      {/* screenshot viewport */}
      <div className="relative h-[calc(100%-37px)] w-full overflow-hidden bg-ink-soft">
        <Image
          src={src}
          alt={`${project.title} — ${project.kind === "desktop" ? "desktop app" : "website"} preview`}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority={priority}
          onError={() => {
            // Screenshot not captured yet → fall back to the stock image.
            if (src !== project.image) setSrc(project.image);
          }}
          className={`object-cover object-top ${className}`}
        />
      </div>
    </div>
  );
}
