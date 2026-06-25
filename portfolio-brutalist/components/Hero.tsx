"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

  // Rotate the headline through profile.titles. Starts at 0 (matches SSR), then
  // advances every 5s once mounted on the client — so no hydration mismatch.
  const [titleIndex, setTitleIndex] = useState(0);
  useEffect(() => {
    if (profile.titles.length <= 1) return;
    const id = setInterval(() => {
      setTitleIndex((i) => (i + 1) % profile.titles.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);
  const title = profile.titles[titleIndex];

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

        {/* Giant headline — rotates through profile.titles every 5s.
            Fixed two-line height + absolutely-positioned swaps so rotating
            titles never reflow the content below. */}
        <h1 className="display relative min-h-[calc(1.7*clamp(3.5rem,15vw,13rem))] text-paper">
          <AnimatePresence>
            <motion.span
              key={titleIndex}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-0 block"
            >
              <span className="block whitespace-nowrap text-[clamp(3.5rem,15vw,13rem)] leading-[0.85]">
                {title[0]}
              </span>
              <span className="flex items-end gap-[2vw] whitespace-nowrap text-[clamp(3.5rem,15vw,13rem)] leading-[0.85]">
                <span className="text-accent">/</span>
                <span>{title[1]}</span>
              </span>
            </motion.span>
          </AnimatePresence>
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
