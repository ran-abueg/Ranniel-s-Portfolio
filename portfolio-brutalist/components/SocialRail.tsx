"use client";

import { Github, Linkedin, Twitter, Instagram, Mail } from "lucide-react";
import { profile, socials } from "@/lib/data";

const iconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
  X: Twitter,
  Instagram: Instagram,
} as const;

/** Persistent right-edge vertical social rail (hidden on small screens). */
export function SocialRail() {
  return (
    <aside
      aria-label="Social links"
      className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-5 px-3 lg:flex"
    >
      <span className="mb-1 h-16 w-px bg-line" aria-hidden />
      {socials.map((s) => {
        const Icon = iconMap[s.label as keyof typeof iconMap];
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={s.label}
            className="focusable text-paper-muted transition-all duration-200 hover:-translate-y-0.5 hover:text-accent"
          >
            <Icon className="h-4 w-4" strokeWidth={1.6} />
          </a>
        );
      })}
      <a
        href={`mailto:${profile.email}`}
        aria-label="Email"
        className="focusable text-paper-muted transition-all duration-200 hover:-translate-y-0.5 hover:text-accent"
      >
        <Mail className="h-4 w-4" strokeWidth={1.6} />
      </a>
      <span className="mt-1 h-16 w-px bg-line" aria-hidden />
    </aside>
  );
}
