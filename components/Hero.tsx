"use client";

import { Magnetic } from "@/components/Magnetic";
import { site } from "@/lib/content";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const links = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "LinkedIn", href: site.linkedin },
  { label: "GitHub", href: site.github },
];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const yName = useTransform(smooth, [0, 1], [0, reduceMotion ? 0 : 48]);
  const yMeta = useTransform(smooth, [0, 1], [0, reduceMotion ? 0 : 90]);
  const yPortrait = useTransform(smooth, [0, 1], [0, reduceMotion ? 0 : 28]);
  const opacity = useTransform(smooth, [0, 0.85], [1, reduceMotion ? 1 : 0.35]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative overflow-hidden px-5 pb-24 pt-16 md:px-8 md:pb-32 md:pt-24"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-10 font-display text-[28vw] leading-none text-ink/[0.035] md:right-0"
        style={{ y: yMeta }}
      >
        SM
      </motion.div>

      <div className="relative mx-auto grid max-w-6xl items-end gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div style={{ y: yName, opacity }}>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
            <span className="block sm:inline">{site.role}</span>
            <span className="hidden sm:inline"> · </span>
            <span className="mt-1 block sm:mt-0 sm:inline">{site.location}</span>
          </p>
          <h1 className="font-display mt-6 text-[clamp(3.4rem,10vw,7.4rem)] leading-[0.9] tracking-[-0.04em] text-ink">
            Sampath
            <br />
            Mora
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted md:text-xl md:leading-9">
            {site.bio}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {links.map((link) => (
              <Magnetic key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex rounded-full border border-line bg-bg-elev px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:border-accent"
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                </a>
              </Magnetic>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="justify-self-start lg:justify-self-end"
          style={{ y: yPortrait }}
        >
          <div className="relative inline-block">
            <div className="pointer-events-none absolute -inset-3 rounded-full border border-line" />
            <Image
              src="/images/sampath.png"
              alt="Portrait of Sampath Mora"
              width={280}
              height={280}
              priority
              sizes="(max-width: 768px) 176px, 224px"
              className="relative h-44 w-44 rounded-full object-cover md:h-56 md:w-56"
            />
          </div>
          <p className="mt-5 max-w-[16rem] font-mono text-[11px] uppercase leading-5 tracking-[0.18em] text-muted">
            2026 Corporate Breakout Performer · Insight Global
          </p>
        </motion.div>
      </div>
    </section>
  );
}
