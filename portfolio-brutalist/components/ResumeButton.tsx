"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, X } from "lucide-react";
import { profile } from "@/lib/data";

/**
 * Résumé preview/download modal, shared across the app.
 *
 * - `<ResumeModal />` is mounted ONCE (in page.tsx) and listens for an event.
 * - `openResume()` fires that event — any trigger (Contact button, header nav,
 *   mobile menu) can call it to open the same modal.
 * - `<ResumeButton />` is the styled Contact-section trigger.
 */

const RESUME_EVENT = "open-resume";

export function openResume() {
  window.dispatchEvent(new Event(RESUME_EVENT));
}

/** Styled trigger used in the Contact section. */
export function ResumeButton() {
  return (
    <button
      type="button"
      onClick={openResume}
      className="focusable group inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/5 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:border-accent hover:bg-accent/10"
    >
      <FileText className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} />
      View résumé
    </button>
  );
}

/** The actual modal — mount once near the app root. */
export function ResumeModal() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  // Listen for open requests from anywhere.
  useEffect(() => {
    const onOpen = () => {
      lastFocused.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    window.addEventListener("open-resume", onOpen);
    return () => window.removeEventListener("open-resume", onOpen);
  }, []);

  // Lock scroll + Escape while open; restore focus on close.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      lastFocused.current?.focus?.();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${profile.name} résumé preview`}
        >
          {/* backdrop */}
          <button
            type="button"
            aria-label="Close résumé preview"
            onClick={() => setOpen(false)}
            className="absolute inset-0 cursor-default bg-ink/80 backdrop-blur-sm"
          />

          {/* panel */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-line bg-ink shadow-2xl shadow-black/50"
          >
            {/* header */}
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-accent" strokeWidth={1.8} />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper">
                  {profile.name} — Résumé
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName}
                  className="focusable group inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent transition-colors hover:border-accent hover:bg-accent/20"
                >
                  <Download className="h-3 w-3 transition-transform group-hover:translate-y-0.5" />
                  Download
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="focusable flex h-7 w-7 items-center justify-center rounded-full border border-line text-paper-muted transition-colors hover:border-accent/50 hover:text-paper"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* PDF preview — iframe has the widest cross-browser PDF support.
                A fallback panel sits behind it for browsers that render the
                iframe blank (e.g. some mobile Safari). */}
            <div className="relative flex-1 bg-paper-faint/5">
              {/* fallback (behind the iframe) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
                <FileText className="h-10 w-10 text-paper-faint" strokeWidth={1.4} />
                <p className="max-w-xs text-sm text-paper-muted">
                  Can&apos;t preview the PDF here? Download it or open it in a new
                  tab.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <a
                    href={profile.resumeUrl}
                    download={profile.resumeFileName}
                    className="focusable inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent hover:bg-accent/20"
                  >
                    <Download className="h-3.5 w-3.5" /> Download
                  </a>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="focusable inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-paper-muted hover:text-paper"
                  >
                    Open in new tab
                  </a>
                </div>
              </div>

              {/* the actual preview, layered on top */}
              <iframe
                src={`${profile.resumeUrl}#view=FitH&toolbar=0`}
                title={`${profile.name} résumé`}
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
