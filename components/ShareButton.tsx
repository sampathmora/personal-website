"use client";

import { ShareModal } from "@/components/ShareModal";
import type { SiteQr } from "@/lib/qr";
import { useState } from "react";

type ShareButtonProps = {
  qr: SiteQr;
  className?: string;
  label?: string;
};

export function ShareButton({
  qr,
  className,
  label = "Share",
}: ShareButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ??
          "inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:border-accent hover:text-ink"
        }
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <QrIcon />
        <span>{label}</span>
      </button>
      <ShareModal open={open} onClose={() => setOpen(false)} qr={qr} />
    </>
  );
}

function QrIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 2h5v5H2V2Zm7 0h5v5H9V2ZM2 9h5v5H2V9Zm8 1h1.5V9H10v1Zm2.5 0H14V9h-1.5v1ZM10 12.5V14h1.5v-1.5H10Zm2.5 0V14H14v-1.5h-1.5ZM9 9h1v1H9V9Zm4 2h1v1h-1v-1Z"
        fill="currentColor"
      />
    </svg>
  );
}
