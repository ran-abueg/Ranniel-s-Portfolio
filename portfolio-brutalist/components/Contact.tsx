"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { SlideLines } from "./SlideText";
import { ResumeButton } from "./ResumeButton";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <section
      id="contact"
      className="shell scroll-mt-20 py-24 sm:py-32"
      aria-label="Contact"
    >
      <SectionLabel index="05" title="Contact" />

      <h2 className="display text-[clamp(2.8rem,11vw,9rem)] text-paper">
        <SlideLines>
          <span>Let&apos;s Work</span>
          <span className="ghost-text">Together</span>
        </SlideLines>
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal delay={0.05} className="lg:col-span-6">
          <p className="max-w-md text-base leading-relaxed text-paper-muted">
            Have a product that needs to ship — or a hard problem hiding behind a
            simple screen? I&apos;m currently {profile.status.toLowerCase()} and
            taking on a couple of new projects this quarter.
          </p>

          <div className="mt-8">
            <span className="label">Email</span>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="focusable link-underline font-sans text-xl font-medium text-paper sm:text-2xl"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="focusable inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-muted transition-colors hover:border-accent/50 hover:text-paper"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-accent" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Résumé */}
          <div className="mt-8">
            <span className="label">Résumé</span>
            <div className="mt-3">
              <ResumeButton />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-6 lg:justify-self-end">
          <span className="label">Elsewhere</span>
          <ul className="mt-4 flex flex-col">
            {socials.map((s, i) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="focusable group flex items-center justify-between gap-8 border-b border-line py-4"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-paper-faint">
                      0{i + 1}
                    </span>
                    <span className="font-sans text-lg text-paper-muted transition-colors group-hover:text-paper">
                      {s.label}
                    </span>
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-paper-faint transition-colors group-hover:text-accent">
                    {s.short} →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
