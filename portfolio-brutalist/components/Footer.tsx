"use client";

import { ArrowUp, Github, Instagram, Linkedin, Twitter } from "lucide-react";
import { nav, profile, socials } from "@/lib/data";
import { Clock } from "./Clock";

const iconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: Twitter,
  Instagram: Instagram,
} as const;

export function Footer() {
  function toTop() {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-soft pt-16">
      <div className="shell">
        {/* top row */}
        <div className="flex flex-col justify-between gap-10 sm:flex-row">
          <div>
            <span className="label">{profile.year} / Portfolio</span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper-muted">
              Built from scratch with Next.js, TypeScript, Tailwind and Framer
              Motion. Designed to be copied, edited and made your own.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focusable link-underline w-fit font-mono text-xs uppercase tracking-[0.14em] text-paper-muted transition-colors hover:text-paper"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4 sm:items-end">
            <button
              type="button"
              onClick={toTop}
              className="focusable group flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-paper-muted transition-colors hover:text-paper"
            >
              Back to top
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line transition-colors group-hover:border-accent/50">
                <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
              </span>
            </button>
            <div className="flex gap-4">
              {socials.map((s) => {
                const Icon = iconMap[s.label as keyof typeof iconMap];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="focusable text-paper-muted transition-colors hover:text-accent"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* giant ghost watermark */}
        <div className="pointer-events-none mt-12 select-none">
          <span className="display block text-center text-[clamp(3.5rem,22vw,18rem)] leading-none ghost-text">
            {profile.lastName}
          </span>
        </div>

        {/* bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-line py-6 sm:flex-row">
          <span className="label">
            © {profile.year} {profile.name}. All rights reserved.
          </span>
          <span className="flex items-center gap-2 label">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-accent" />
            Local time
            <Clock className="text-[11px] text-paper" />
          </span>
        </div>
      </div>
    </footer>
  );
}
