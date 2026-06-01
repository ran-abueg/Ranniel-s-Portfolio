"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
  once?: boolean;
};

/**
 * Scroll-triggered entrance animation.
 *
 * NOTE: the `hidden`/`show` values are intentionally CONSTANT (not branched on
 * `useReducedMotion`). Branching the rendered initial state on a hook that
 * resolves differently on server vs client is what caused React hydration
 * mismatches. Reduced-motion is honored globally instead: `globals.css` zeroes
 * out animation/transition durations under `prefers-reduced-motion`.
 */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  className,
  as = "div",
  once = true,
}: RevealProps) {
  const variants: Variants = {
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
    >
      {children}
    </MotionTag>
  );
}
