"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, profile } from "@/lib/data";
import { ThemeToggle } from "./ThemeToggle";
import { openResume } from "./ResumeButton";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav item whose section is in the middle band of
  // the viewport. The -45%/-45% rootMargin makes a thin "active line" so only
  // one section is current at a time.
  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActiveId(hit.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.5, 1] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Lock scroll when the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-ink/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between">
        {/* Wordmark */}
        <a
          href="#top"
          className="focusable group flex items-baseline gap-2"
          aria-label={`${profile.name} — home`}
        >
          <span className="font-mono text-sm font-bold uppercase tracking-[0.18em] text-paper">
            {profile.firstName}
            <span className="text-accent">.</span>
            {profile.lastName.slice(0, 1)}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-label text-paper-faint sm:inline">
            / dev
          </span>
        </a>

        {/* Right cluster */}
        <div className="flex items-center gap-3 sm:gap-5">
          <span className="hidden items-center gap-2 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="label text-paper">{profile.status}</span>
          </span>

          <span className="hidden h-4 w-px bg-line sm:block" />

          <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = activeId === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "true" : undefined}
                  className={`focusable link-underline flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    active ? "text-accent" : "text-paper-muted hover:text-paper"
                  }`}
                >
                  <span
                    className={`h-1 w-1 rounded-full bg-accent transition-opacity ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                    aria-hidden
                  />
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={openResume}
              className="focusable rounded-full border border-accent/40 bg-accent/5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:border-accent hover:bg-accent/10"
            >
              Résumé
            </button>
          </nav>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="focusable flex h-8 w-8 items-center justify-center rounded-full border border-line text-paper transition-colors hover:border-accent/50 md:hidden"
          >
            {open ? (
              <X className="h-4 w-4" strokeWidth={1.6} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            className="fixed inset-0 top-16 z-40 bg-ink/95 backdrop-blur-lg md:hidden"
          >
            <nav
              aria-label="Mobile"
              className="shell flex flex-col gap-2 pt-10"
            >
              {nav.map((item, i) => {
                const active = activeId === item.href.slice(1);
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "true" : undefined}
                    initial={{ opacity: 0, x: reduce ? 0 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : 0.06 * i + 0.05 }}
                    className="flex items-baseline justify-between border-b border-line py-5"
                  >
                    <span
                      className={`display text-5xl ${active ? "text-accent" : "text-paper"}`}
                    >
                      {item.label}
                    </span>
                    <span className="label text-paper-faint">0{i + 1}</span>
                  </motion.a>
                );
              })}
              <motion.button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openResume();
                }}
                initial={{ opacity: 0, x: reduce ? 0 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: reduce ? 0 : 0.06 * nav.length + 0.05 }}
                className="flex items-baseline justify-between border-b border-line py-5 text-left"
              >
                <span className="display text-5xl text-accent">Résumé</span>
                <span className="label text-paper-faint">0{nav.length + 1}</span>
              </motion.button>
              <div className="mt-8 flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="label text-paper">{profile.status}</span>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
