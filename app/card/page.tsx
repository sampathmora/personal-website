import { CardActions } from "@/components/CardActions";
import { QrMark } from "@/components/QrMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { site } from "@/lib/content";
import { getSiteQr } from "@/lib/qr";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "Card — Sampath Mora",
  },
  description:
    "Digital business card for Sampath Mora, Staff Software Engineer at Insight Global in Atlanta, GA.",
  appleWebApp: {
    capable: true,
    title: "Sampath Mora",
    statusBarStyle: "default",
  },
};

export default async function CardPage() {
  const qr = await getSiteQr();

  return (
    <main
      id="top"
      className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 py-6"
    >
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted hover:text-ink"
        >
          Full site
        </Link>
        <ThemeToggle />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
          {site.role}
        </p>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
          Insight Global · {site.location}
        </p>
        <h1 className="font-display mt-4 text-5xl tracking-tight text-ink">
          {site.name}
        </h1>

        <div className="mt-8">
          <QrMark svg={qr.svg} size="lg" />
        </div>
        <p className="mt-4 font-mono text-[11px] tracking-[0.08em] text-muted">
          {qr.url.replace(/^https?:\/\//, "")}
        </p>

        <div className="mt-8 grid w-full grid-cols-2 gap-3">
          <a
            href={`mailto:${site.email}`}
            className="rounded-full border border-line bg-bg-elev px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink hover:border-accent"
          >
            Email
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line bg-bg-elev px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink hover:border-accent"
          >
            LinkedIn
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line bg-bg-elev px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink hover:border-accent"
          >
            GitHub
          </a>
          <CardActions url={qr.url} />
          <a
            href="/sampath-mora.vcf"
            className="col-span-2 rounded-full border border-line bg-bg-elev px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink hover:border-accent"
          >
            Save contact
          </a>
        </div>
      </div>
    </main>
  );
}
