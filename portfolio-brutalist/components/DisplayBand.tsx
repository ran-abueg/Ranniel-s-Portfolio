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

  // Split every band word across two drifting rows; the second row leads with
  // the ghost (outline) treatment so the rows feel layered. Works for any
  // number of words, not just four.
  const half = Math.ceil(profile.band.length / 2);
  const rows = [
    { words: profile.band.slice(0, half), x: xLeft, startGhost: false },
    { words: profile.band.slice(half), x: xRight, startGhost: true },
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
            {row.words.map((word, j) => {
              // Alternate filled/ghost per word; the row's starting treatment
              // is offset so the two rows don't line up.
              const ghost = row.startGhost ? j % 2 === 0 : j % 2 === 1;
              return (
                <span key={j} className="flex shrink-0 items-center gap-[3vw]">
                  <span
                    className={`display text-[clamp(3rem,13vw,11rem)] ${
                      ghost ? "ghost-text" : "text-paper"
                    }`}
                  >
                    {word}
                  </span>
                  <span className="h-3 w-3 shrink-0 rounded-full bg-accent sm:h-5 sm:w-5" />
                </span>
              );
            })}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
