"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  Code2,
  Database,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Hexagon,
  Languages,
  Layers,
  Network,
  Plus,
  SquareCode,
  X,
  type LucideIcon,
} from "lucide-react";
import { certificates, type Certificate } from "@/lib/data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { SlideLines } from "./SlideText";

const icons: Record<Certificate["icon"], LucideIcon> = {
  GraduationCap,
  BadgeCheck,
  Layers,
  Code2,
  Hexagon,
  SquareCode,
  Network,
  Database,
  Languages,
};

/** Build a URL-safe path for a file that may contain spaces. */
const certSrc = (file: string) => `/certificates/${encodeURIComponent(file)}`;

export function Certifications() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-t border-line bg-ink-soft py-20 sm:py-28"
      aria-label="Certifications"
    >
      <div className="shell">
        <SectionLabel index="04" title="Certifications" />

        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display text-[clamp(2rem,6vw,4.5rem)] text-paper">
            <SlideLines>
              <span>Certified</span>
              <span className="ghost-text">& Verified</span>
            </SlideLines>
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-paper-muted">
            Courses, credentials and badges I&apos;ve earned. Click any card to
            view or download the certificate.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => {
            const Icon = icons[c.icon] ?? BadgeCheck;
            return (
              <Reveal key={c.file} delay={0.04 * (i % 3)}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="focusable group flex h-full w-full flex-col overflow-hidden rounded-sm border border-line bg-ink text-left transition-colors hover:border-accent/40"
                >
                  {/* preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-ink-soft">
                    {c.type === "image" ? (
                      <Image
                        src={certSrc(c.file)}
                        alt={`${c.title} certificate`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top opacity-90 grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0"
                      />
                    ) : (
                      // PDF tile — no raster thumbnail, so a branded placeholder
                      <div className="grid-overlay flex h-full w-full items-center justify-center">
                        <FileText
                          className="h-10 w-10 text-paper-faint transition-colors duration-300 group-hover:text-accent"
                          strokeWidth={1.2}
                        />
                        <span className="absolute bottom-2 right-2 font-mono text-[9px] uppercase tracking-[0.14em] text-paper-faint">
                          PDF
                        </span>
                      </div>
                    )}
                    {c.highlight && (
                      <span className="absolute left-3 top-3 pill pill-accent bg-ink/70 backdrop-blur">
                        {c.highlight}
                      </span>
                    )}
                    {/* hover "view" affordance */}
                    <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-line bg-ink/70 text-paper-muted opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100 group-hover:text-accent">
                      <Plus className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* meta */}
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-accent" strokeWidth={1.5} />
                      <span className="font-mono text-xs tabular-nums text-paper-faint">
                        {c.year}
                      </span>
                    </div>
                    <h3 className="font-sans text-base font-semibold leading-snug text-paper">
                      {c.title}
                    </h3>
                    <span className="mt-auto label normal-case tracking-normal text-paper-muted">
                      {c.issuer}
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <CertificateLightbox
        active={active}
        onClose={() => setActive(null)}
        onNavigate={(dir) =>
          setActive((cur) => {
            if (cur === null) return cur;
            const n = certificates.length;
            return (cur + dir + n) % n;
          })
        }
      />
    </section>
  );
}

/* ============================================================
   Lightbox — full certificate view (image or PDF) with
   download, open-in-new-tab, prev/next, Escape + backdrop close.
   ============================================================ */
function CertificateLightbox({
  active,
  onClose,
  onNavigate,
}: {
  active: number | null;
  onClose: () => void;
  onNavigate: (dir: 1 | -1) => void;
}) {
  const open = active !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const cert = open ? certificates[active] : null;

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(1);
      if (e.key === "ArrowLeft") onNavigate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {open && cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${cert.title} certificate`}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-line bg-ink shadow-2xl shadow-black/50"
          >
            {/* header */}
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
              <div className="min-w-0">
                <h3 className="truncate font-sans text-sm font-semibold text-paper">
                  {cert.title}
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper-faint">
                  {cert.issuer} · {cert.year}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={certSrc(cert.file)}
                  download
                  className="focusable group inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent transition-colors hover:border-accent hover:bg-accent/20"
                >
                  <Download className="h-3 w-3 transition-transform group-hover:translate-y-0.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <a
                  href={certSrc(cert.file)}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Open in new tab"
                  className="focusable flex h-7 w-7 items-center justify-center rounded-full border border-line text-paper-muted transition-colors hover:border-accent/50 hover:text-paper"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="focusable flex h-7 w-7 items-center justify-center rounded-full border border-line text-paper-muted transition-colors hover:border-accent/50 hover:text-paper"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* body */}
            <div className="relative flex-1 overflow-auto bg-paper-faint/5">
              {cert.type === "image" ? (
                <div className="relative h-full min-h-[50vh] w-full">
                  <Image
                    src={certSrc(cert.file)}
                    alt={`${cert.title} certificate`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-contain p-3"
                  />
                </div>
              ) : (
                <iframe
                  src={`${certSrc(cert.file)}#view=FitH`}
                  title={`${cert.title} certificate`}
                  className="h-[70vh] w-full border-0 bg-white"
                />
              )}
            </div>

            {/* footer nav */}
            <div className="flex items-center justify-between border-t border-line px-5 py-2.5">
              <button
                type="button"
                onClick={() => onNavigate(-1)}
                className="focusable font-mono text-[10px] uppercase tracking-[0.14em] text-paper-muted transition-colors hover:text-paper"
              >
                ← Prev
              </button>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper-faint">
                {String((active ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(certificates.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => onNavigate(1)}
                className="focusable font-mono text-[10px] uppercase tracking-[0.14em] text-paper-muted transition-colors hover:text-paper"
              >
                Next →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
