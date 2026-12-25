"use client";

import { QrMark } from "@/components/QrMark";
import { site } from "@/lib/content";
import type { SiteQr } from "@/lib/qr";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

type ShareModalProps = {
  open: boolean;
  onClose: () => void;
  qr: SiteQr;
};

export function ShareModal({ open, onClose, qr }: ShareModalProps) {
  const reduceMotion = useReducedMotion();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      previous?.focus();
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(qr.url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  function downloadSvg() {
    const blob = new Blob([qr.svg], { type: "image/svg+xml;charset=utf-8" });
    triggerDownload(blob, "sampath-mora-qr.svg");
  }

  function downloadPng() {
    const link = document.createElement("a");
    link.href = qr.png;
    link.download = "sampath-mora-qr.png";
    link.click();
  }

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-[#17140f]/45 backdrop-blur-[2px]"
            aria-label="Close share dialog"
            onClick={onClose}
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 w-full max-w-md rounded-[1.5rem] border border-line bg-bg-elev p-6 shadow-[var(--shadow)] sm:p-8"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  Share
                </p>
                <h2 id={titleId} className="font-display mt-2 text-3xl text-ink">
                  {site.name}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {site.role} · {site.location}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted hover:text-ink"
              >
                Close
              </button>
            </div>

            <div className="mt-6 flex justify-center">
              <QrMark svg={qr.svg} />
            </div>

            <p className="mt-4 text-center font-mono text-[11px] tracking-[0.08em] text-muted">
              {qr.url.replace(/^https?:\/\//, "")}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={copyLink}
                className="rounded-full border border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink hover:border-accent"
              >
                {copied ? "Copied" : "Copy link"}
              </button>
              <Link
                href="/card"
                className="rounded-full border border-line px-4 py-2.5 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink hover:border-accent"
                onClick={onClose}
              >
                Open card
              </Link>
              <button
                type="button"
                onClick={downloadPng}
                className="rounded-full border border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink hover:border-accent"
              >
                Download PNG
              </button>
              <button
                type="button"
                onClick={downloadSvg}
                className="rounded-full border border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink hover:border-accent"
              >
                Download SVG
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

function emptySubscribe() {
  return () => {};
}

function triggerDownload(blob: Blob, filename: string) {
  const href = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(href);
}
