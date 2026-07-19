"use client";

import {
  Boxes,
  Database,
  PenTool,
  Server,
  type LucideIcon,
} from "lucide-react";
import { about, stack } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { SlideText } from "./SlideText";

const groupIcon: Record<string, LucideIcon> = {
  Frontend: Boxes,
  Backend: Server,
  Database: Database,
  Tools: PenTool,
};

export function About() {
  return (
    <section id="about" className="shell scroll-mt-20 py-20 sm:py-28">
      <SectionLabel index="01" title="About" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* bio */}
        <div className="lg:col-span-7">
          <SlideText
            as="h2"
            lines={about.lead}
            className="display max-w-2xl text-[clamp(1.9rem,4.5vw,3.4rem)] text-paper"
          />
          <div className="mt-8 max-w-xl space-y-5">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className="text-[15px] leading-relaxed text-paper-muted sm:text-base">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* stack */}
        <div className="lg:col-span-5">
          <Reveal>
            <span className="label">Tech stack</span>
          </Reveal>
          <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2">
            {stack.map((group, i) => {
              const Icon = groupIcon[group.label] ?? Boxes;
              return (
                <Reveal key={group.label} delay={0.05 * i}>
                  <div className="h-full bg-ink p-5">
                    <div className="mb-4 flex items-center gap-2">
                      <Icon
                        className="h-4 w-4 text-accent"
                        strokeWidth={1.6}
                      />
                      <span className="label text-paper">{group.label}</span>
                    </div>
                    <ul className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-paper-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
            {/* Fill the trailing empty cell on the 2-col layout so the gray
                grid backing doesn't show through when there's an odd count. */}
            {stack.length % 2 === 1 && (
              <div className="hidden bg-ink sm:block" aria-hidden />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
