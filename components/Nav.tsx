"use client";

import { ShareButton } from "@/components/ShareButton";
import { navItems, site } from "@/lib/content";
import type { SiteQr } from "@/lib/qr";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useEffect, useState } from "react";

export function Nav({ qr }: { qr: SiteQr }) {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 80) {
        setActive("");
        return;
      }

      const marker = window.scrollY + 140;
      let current = "";
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (
          section &&
          section.getBoundingClientRect().top + window.scrollY <= marker
        ) {
          current = item.id;
        }
      }
      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled
          ? "border-line/80 bg-bg/85 backdrop-blur-md"
          : "border-transparent bg-bg/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#top"
          className="font-display text-lg tracking-tight text-ink"
          aria-label={`${site.name}, back to top`}
        >
          SM
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                active === item.id ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-accent transition-all ${
                  active === item.id ? "w-full" : "w-0"
                }`}
              />
            </a>
          ))}
          <ShareButton qr={qr} />
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <ShareButton qr={qr} label="QR" />
          <ThemeToggle />
          <button
            type="button"
            className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-line px-5 py-4 md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="font-mono text-xs uppercase tracking-[0.2em] text-ink"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
