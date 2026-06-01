"use client";

import { useEffect, useRef, useState } from "react";
import type { ElementType, ReactNode } from "react";

/**
 * Editorial "slide-up" reveal for headings: each line sits inside an
 * overflow-hidden mask and slides up from below as it scrolls into view.
 *
 * Implemented with a plain IntersectionObserver + CSS transitions (not
 * framer-motion `whileInView`) for two reasons:
 *   1. It can't get orphaned by React StrictMode's double-mount in dev, which
 *      was leaving headings stuck in their hidden (clipped) state.
 *   2. A safety timeout force-reveals after 1.2s, so text is NEVER permanently
 *      hidden even if the observer misfires.
 * Reduced-motion is honored globally (globals.css collapses the transition).
 */
function useReveal<T extends HTMLElement>(once = true) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Safety net: never let content stay hidden.
    const failSafe = window.setTimeout(() => setShown(true), 1200);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            if (once) io.disconnect();
          } else if (!once) {
            setShown(false);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);

    return () => {
      window.clearTimeout(failSafe);
      io.disconnect();
    };
  }, [once]);

  return { ref, shown };
}

type SlideTextProps = {
  lines: string | string[];
  as?: ElementType;
  className?: string;
  stagger?: number;
  trailing?: ReactNode;
  once?: boolean;
};

export function SlideText({
  lines,
  as: Tag = "span",
  className = "",
  stagger = 0.08,
  trailing,
  once = true,
}: SlideTextProps) {
  const arr = Array.isArray(lines) ? lines : [lines];
  return (
    <Tag className={className}>
      <SlideLines once={once} stagger={stagger}>
        {arr.map((line, i) => (
          <span key={i}>
            {line}
            {i === arr.length - 1 && trailing}
          </span>
        ))}
      </SlideLines>
    </Tag>
  );
}

/**
 * Lower-level variant: each child is treated as one masked line that slides up.
 * Use when lines need their own JSX/styling (e.g. a ghost-text second line).
 */
export function SlideLines({
  children,
  className = "",
  stagger = 0.08,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  once?: boolean;
}) {
  const { ref, shown } = useReveal<HTMLSpanElement>(once);
  const lines = Array.isArray(children) ? children : [children];

  return (
    <span ref={ref} className="block">
      {lines.map((line, i) => (
        <span
          key={i}
          className={`block overflow-hidden pb-[0.12em] ${className}`}
          style={{ verticalAlign: "top" }}
        >
          <span
            className="block will-change-transform"
            style={{
              transform: shown ? "translateY(0%)" : "translateY(110%)",
              transition: `transform 0.7s cubic-bezier(0.16,1,0.3,1) ${i * stagger}s`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
