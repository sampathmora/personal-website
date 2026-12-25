"use client";

import { useEffect, useState } from "react";

type CardActionsProps = {
  url: string;
};

export function CardActions({ url }: CardActionsProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      className="rounded-full border border-line bg-bg-elev px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink hover:border-accent"
    >
      {copied ? "Copied" : "Copy link"}
    </button>
  );
}
