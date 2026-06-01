"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Clock } from "./Clock";

const moods = [
  { tag: "in flow", glyph: "✦" },
  { tag: "shipping", glyph: "☕" },
  { tag: "debugging", glyph: "🐛" },
  { tag: "refactoring", glyph: "✎" },
];

/**
 * Small fixed bottom-left widget: a live clock + a playful status toggle
 * that cycles through developer "moods". Hidden on the smallest screens.
 */
export function CornerWidget() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const mood = moods[i];

  return (
    <div className="fixed bottom-4 left-4 z-40 hidden items-center gap-2 sm:flex">
      <span className="flex items-center gap-2 rounded-full border border-line bg-ink/70 px-3 py-1.5 backdrop-blur-md">
        <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
        <Clock className="text-[11px] text-paper-muted" />
      </span>

      <button
        type="button"
        onClick={() => setI((v) => (v + 1) % moods.length)}
        aria-label={`Status: ${mood.tag}. Click to change.`}
        className="focusable group flex items-center gap-2 rounded-full border border-line bg-ink/70 px-3 py-1.5 backdrop-blur-md transition-colors hover:border-accent/50"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={mood.tag}
            initial={{ opacity: 0, y: reduce ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -6 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2"
          >
            <span aria-hidden className="text-xs">
              {mood.glyph}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper-muted group-hover:text-paper">
              {mood.tag}
            </span>
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
