"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { profile } from "@/lib/data";

export function Hero() {
  // Constant values (no useReducedMotion branch) keep SSR and client markup
  // identical — avoids hydration mismatch. Reduced-motion is honored globally
  // via globals.css (durations collapse to ~0).
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      id="top"
      className="relative grid-overlay min-h-[100svh] overflow-hidden pb-10 pt-24 sm:pt-28"
      aria-label="Intro"
    >
      {/* corner micro-captions */}
      <div className="shell pointer-events-none absolute inset-x-0 top-20 hidden justify-between sm:flex">
        <span className="label">{profile.location}</span>
        <span className="label">{profile.year} / Portfolio</span>
      </div>

      <div className="shell relative flex h-full flex-col justify-center">
        {/* index marker */}
        <motion.div {...rise(0.05)} className="mb-6 flex items-center gap-3">
          <span className="label text-accent">00 /</span>
          <span className="hairline max-w-[120px]" />
          <span className="label">Selected developer</span>
        </motion.div>

        {/* Giant headline */}
        <h1 className="display text-paper">
          <motion.span
            {...rise(0.12)}
            className="block text-[clamp(3.5rem,15vw,13rem)]"
          >
            {profile.headline[0]}
          </motion.span>
          <motion.span
            {...rise(0.2)}
            className="flex items-end gap-[2vw] text-[clamp(3.5rem,15vw,13rem)]"
          >
            <span className="text-accent">/</span>
            <span>{profile.headline[1]}</span>
          </motion.span>
        </h1>

        {/* tags + image + name row */}
        <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          {/* tags */}
          <motion.div
            {...rise(0.32)}
            className="flex flex-wrap content-end gap-2 lg:col-span-4"
          >
            {profile.heroTags.map((t, i) => (
              <span key={t} className={`pill ${i === 0 ? "pill-accent" : ""}`}>
                {t}
              </span>
            ))}
            <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-paper-muted">
              Building web apps end-to-end — from the data model to the last 8px
              of polish.
            </p>
          </motion.div>

          {/* feature image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-sm border border-line lg:col-span-4"
          >
            <Image
              src="/ranniel.jpg"
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 280px, 320px"
              className="object-cover object-top grayscale transition-[filter] duration-500 hover:grayscale-0"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
            <span className="absolute bottom-2 left-2 label text-paper">
              Open for work
            </span>
          </motion.div>

          {/* huge name, lower-right */}
          <motion.div
            {...rise(0.44)}
            className="flex flex-col items-start lg:col-span-4 lg:items-end"
          >
            <span className="label mb-2 flex items-center gap-1 text-paper-muted">
              <ArrowDownRight className="h-3 w-3" /> the developer
            </span>
            <span className="display text-right text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.82] text-paper">
              {profile.firstName}
              <br />
              <span className="ghost-text">{profile.lastName}</span>
            </span>
          </motion.div>
        </div>
      </div>

      {/* bottom-left scroll hint */}
      <div className="shell pointer-events-none absolute inset-x-0 bottom-6 hidden items-center gap-2 sm:flex">
        <motion.span
          aria-hidden
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-paper-faint"
        >
          <ArrowDownRight className="h-4 w-4 rotate-45" />
        </motion.span>
        <span className="label">Scroll to explore</span>
      </div>
    </section>
  );
}
