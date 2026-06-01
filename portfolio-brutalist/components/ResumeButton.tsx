"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText, X } from "lucide-react";
import { profile } from "@/lib/data";

/**
 * "View résumé" button → opens a modal that previews the PDF inline
 * (via <object>, with a graphic fallback) and offers a download button.
 * Accessible: focus moves into the dialog, Escape closes, scroll is locked,
 * and focus returns to the trigger on close.
 */
export function ResumeButton() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll + wire Escape while the modal is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Move focus into the dialog.
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus(); // restore focus to trigger
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="focusable group inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/5 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition-colors hover:border-accent hover:bg-accent/10"
      >
        <FileText className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} />
        View résumé
      </button>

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
                    Can&apos;t preview the PDF here? Download it or open it in a
                    new tab.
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
    </>
  );
}
