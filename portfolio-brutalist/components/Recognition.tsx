"use client";

import { Award, Mic, Rocket, Star, type LucideIcon } from "lucide-react";
import { milestones } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { SlideLines } from "./SlideText";

const icons: Record<string, LucideIcon> = { Award, Star, Rocket, Mic };

export function Recognition() {
  return (
    <section className="shell scroll-mt-20 py-20 sm:py-28">
      <SectionLabel index="03" title="Recognition & Milestones" />

      <h2 className="display mb-12 max-w-3xl text-[clamp(2rem,5vw,3.6rem)] text-paper">
        <SlideLines>
          <span>
            Moments that<span className="text-accent">.</span> mattered
          </span>
        </SlideLines>
      </h2>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {milestones.map((m, i) => {
          const Icon = icons[m.icon] ?? Award;
          return (
            <Reveal key={m.title} delay={0.06 * i}>
              <article className="group flex h-full flex-col justify-between gap-8 bg-ink-card p-6 transition-colors duration-300 hover:bg-ink sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="label text-accent">{m.category}</span>
                  <span className="font-mono text-xs tabular-nums text-paper-faint">
                    {m.year}
                  </span>
                </div>
                <Icon
                  className="h-7 w-7 text-paper transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-accent"
                  strokeWidth={1.4}
                />
                <div>
                  <h3 className="font-sans text-lg font-semibold leading-snug text-paper">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper-muted">
                    {m.description}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
