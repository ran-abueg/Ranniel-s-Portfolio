"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile } from "@/lib/data";

/**
 * Oversized text rows that drift horizontally as the section scrolls past.
 * Alternating rows move in opposite directions for a layered, kinetic feel.
 * (Scroll-linked `style` transforms apply only after mount, so they don't
 * affect SSR markup — safe for hydration.)
 */
export function DisplayBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ["8%", "-18%"]);
  const xRight = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  const rows = [
    { words: [profile.band[0], profile.band[1]], x: xLeft, ghost: false },
    { words: [profile.band[2], profile.band[3]], x: xRight, ghost: true },
  ];

  return (
    <section
      ref={ref}
      aria-hidden
      className="relative overflow-hidden border-y border-line bg-ink-soft py-16 sm:py-24"
    >
      <div className="flex flex-col gap-2 sm:gap-4">
        {rows.map((row, i) => (
          <motion.div
            key={i}
            style={{ x: row.x }}
            className="flex shrink-0 items-center gap-[3vw] whitespace-nowrap"
          >
            <span
              className={`display text-[clamp(3rem,13vw,11rem)] ${
                row.ghost ? "ghost-text" : "text-paper"
              }`}
            >
              {row.words[0]}
            </span>
            <span className="h-3 w-3 shrink-0 rounded-full bg-accent sm:h-5 sm:w-5" />
            <span
              className={`display text-[clamp(3rem,13vw,11rem)] ${
                row.ghost ? "text-paper" : "ghost-text"
              }`}
            >
              {row.words[1]}
            </span>
            <span className="h-3 w-3 shrink-0 rounded-full bg-accent sm:h-5 sm:w-5" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
