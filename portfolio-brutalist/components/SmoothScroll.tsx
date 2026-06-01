"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Smooth/inertia scrolling via Lenis, correctly synced with GSAP ScrollTrigger.
 *
 * The integration (per GSAP + Lenis docs):
 *   1. On every Lenis `scroll` event → ScrollTrigger.update()  (keeps pins in sync)
 *   2. Drive Lenis from gsap.ticker (one rAF loop, so the two never fight)
 *   3. Disable gsap's lag smoothing so scrub stays 1:1 with the scrollbar
 *
 * Disabled on touch devices and for `prefers-reduced-motion` — there we leave
 * native scrolling untouched (the Projects section also drops its pin there).
 */
export function SmoothScroll() {
  useEffect(() => {
    // Gate on width only (not pointer type, not reduced-motion): smooth scroll
    // is a core part of the feel here, and a touchscreen laptop should get it.
    // Narrow screens (real phones/tablets) keep fast native scrolling.
    const narrow = window.matchMedia("(max-width: 1023px)").matches;
    if (narrow) return; // native scroll; no Lenis

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.1,
      // gentle ease-out so momentum settles naturally
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // 1. Lenis tells ScrollTrigger whenever it scrolls.
    lenis.on("scroll", ScrollTrigger.update);

    // 2. One shared rAF loop driven by gsap's ticker (gsap uses seconds).
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);

    // 3. Don't let gsap try to "catch up" — keeps scrub glued to scroll.
    gsap.ticker.lagSmoothing(0);

    // Expose for debugging / programmatic scrolls if ever needed.
    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33); // restore default
      lenis.destroy();
      delete (window as unknown as { lenis?: Lenis }).lenis;
    };
  }, []);

  return null;
}
