import { Magnetic } from "@/components/Magnetic";
import { Reveal } from "@/components/Reveal";
import { ShareButton } from "@/components/ShareButton";
import { site } from "@/lib/content";
import type { SiteQr } from "@/lib/qr";

const links = [
  { label: "Email", href: `mailto:${site.email}`, detail: site.email },
  { label: "LinkedIn", href: site.linkedin, detail: "linkedin.com/in/smora" },
  { label: "GitHub", href: site.github, detail: "github.com/sampathmora" },
];

export function Contact({ qr }: { qr: SiteQr }) {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-line px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
            05 — Contact
          </p>
          <h2 className="font-display mt-4 max-w-3xl text-4xl leading-[1.1] tracking-tight text-ink md:text-6xl">
            Let’s build something considered.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            Open to thoughtful conversations about engineering, product, and
            teams that care about craft.
          </p>
          <div className="mt-6">
            <ShareButton qr={qr} label="Share QR" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {links.map((link, index) => (
            <Reveal key={link.label} delay={index * 0.05}>
              <Magnetic className="h-full">
                <a
                  href={link.href}
                  className="flex h-full flex-col rounded-[1.25rem] border border-line bg-bg-elev px-6 py-6 transition-colors hover:border-accent/50"
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    {link.label}
                  </span>
                  <span className="mt-4 text-ink">{link.detail}</span>
                </a>
              </Magnetic>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
