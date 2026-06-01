"use client";

import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { SlideLines } from "./SlideText";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-t border-line bg-ink-soft py-20 sm:py-28"
    >
      <div className="shell">
        <SectionLabel index="05" title="Testimonials" />

        <h2 className="display mb-14 text-[clamp(2.4rem,8vw,6.5rem)] text-paper">
          <SlideLines>
            <span>What People</span>
            <span className="ghost-text">Say</span>
          </SlideLines>
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={0.07 * i}>
              <figure
                className={`flex h-full flex-col justify-between rounded-sm border border-line bg-ink-card p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7 ${
                  i === 1 ? "md:mt-10" : ""
                }`}
              >
                <Quote
                  className="h-6 w-6 text-accent"
                  strokeWidth={1.4}
                  aria-hidden
                />
                <blockquote className="mt-5 font-sans text-[15px] leading-relaxed text-paper sm:text-base">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 border-t border-line pt-4">
                  <div className="font-sans text-sm font-semibold text-paper">
                    {t.name}
                  </div>
                  <div className="label mt-1">{t.title}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
