"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MousePointerClick } from "lucide-react";
import { projects } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function FeaturedWork() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = projects[active];

  return (
    <section
      id="work"
      className="relative scroll-mt-20 border-t border-line bg-ink-soft py-20 sm:py-28"
    >
      <div className="shell">
        <SectionLabel index="02" title="Selected Projects" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — heading + list */}
          <div className="lg:col-span-6">
            <Reveal>
              <h2 className="display text-[clamp(2.2rem,6vw,4.5rem)] text-paper">
                Featured
                <br />
                <span className="ghost-text">Work</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-paper-muted">
                Four projects that show the range — realtime systems, collaborative
                tooling, design infrastructure, and serverless analytics.
              </p>
            </Reveal>

            <ul className="mt-10 border-t border-line">
              {projects.map((p, i) => {
                const isActive = i === active;
                return (
                  <li key={p.index}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => !reduce && setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-pressed={isActive}
                      aria-label={`Show ${p.title}`}
                      className="focusable group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line py-5 text-left transition-colors"
                    >
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isActive ? "text-accent" : "text-paper-faint"
                        }`}
                      >
                        {p.index}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={`block truncate font-sans text-xl font-semibold transition-colors sm:text-2xl ${
                            isActive ? "text-paper" : "text-paper-muted group-hover:text-paper"
                          }`}
                        >
                          {p.title}
                        </span>
                        <span className="mt-1 hidden truncate font-mono text-[10px] uppercase tracking-[0.12em] text-paper-faint sm:block">
                          {p.tags.join(" · ")}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                          isActive
                            ? "translate-x-0 translate-y-0 text-accent opacity-100"
                            : "-translate-x-1 translate-y-1 text-paper-faint opacity-0 group-hover:opacity-100"
                        }`}
                        strokeWidth={1.6}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 flex items-center gap-2 label">
              <MousePointerClick className="h-3.5 w-3.5 text-accent" />
              Click a project to open
            </p>
          </div>

          {/* RIGHT — laptop preview (desktop only) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-24">
              <Laptop>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.index}
                    initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: reduce ? 1 : 0.98 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.image}
                      alt={`${current.title} preview`}
                      fill
                      sizes="600px"
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 pill pill-accent bg-ink/70 backdrop-blur">
                      {current.accentLabel}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </Laptop>

              {/* meta under the laptop */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.index}
                  initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -10 }}
                  transition={{ duration: 0.3 }}
                  className="mt-7 flex items-start justify-between gap-6"
                >
                  <div>
                    <h3 className="font-sans text-2xl font-semibold text-paper">
                      {current.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-paper-muted">
                      {current.blurb}
                    </p>
                  </div>
                  <span className="label shrink-0">{current.year}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* MOBILE — stacked cards */}
          <div className="flex flex-col gap-6 lg:hidden">
            {projects.map((p) => (
              <Reveal key={p.index}>
                <a
                  href={p.href}
                  className="focusable group block overflow-hidden rounded-sm border border-line bg-ink"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={`${p.title} preview`}
                      fill
                      sizes="100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 pill pill-accent bg-ink/70 backdrop-blur">
                      {p.accentLabel}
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
                      <span className="label">{p.year}</span>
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
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Pure-CSS laptop mockup. */
function Laptop({ children }: { children: React.ReactNode }) {
  return (
    <div className="select-none">
      {/* lid / screen */}
      <div className="relative rounded-t-xl border border-line bg-ink p-2.5 shadow-2xl shadow-black/40">
        <div className="flex items-center gap-1.5 pb-2">
          <span className="h-2 w-2 rounded-full bg-paper-faint/60" />
          <span className="h-2 w-2 rounded-full bg-paper-faint/40" />
          <span className="h-2 w-2 rounded-full bg-paper-faint/30" />
          <span className="ml-3 font-mono text-[9px] uppercase tracking-[0.14em] text-paper-faint">
            preview.app
          </span>
        </div>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-line bg-ink-soft">
          {children}
        </div>
      </div>
      {/* base */}
      <div className="relative mx-auto h-3 w-[112%] -translate-x-[5.3%] rounded-b-xl border border-t-0 border-line bg-ink-soft">
        <span className="absolute left-1/2 top-0 h-1 w-24 -translate-x-1/2 rounded-b-md bg-line" />
      </div>
    </div>
  );
}
