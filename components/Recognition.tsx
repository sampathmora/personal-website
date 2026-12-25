"use client";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { recognition } from "@/lib/content";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Recognition() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : 40, reduceMotion ? 0 : -40]);

  return (
    <section
      ref={ref}
      id="recognition"
      className="scroll-mt-24 border-t border-line px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          eyebrow="Recognition"
          title="A year of building, recognized."
        />

        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <motion.div style={{ y }} className="lg:sticky lg:top-28">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
                {recognition.year}
              </p>
              <h3 className="font-display mt-4 text-3xl leading-tight text-ink md:text-4xl">
                {recognition.title}
              </h3>
              <p className="mt-3 text-muted">{recognition.organization}</p>
            </motion.div>
          </Reveal>

          <Reveal delay={0.08}>
            <blockquote className="border-l border-accent/50 pl-6 md:pl-10">
              <p className="font-display text-2xl leading-snug text-ink md:text-[2rem] md:leading-[1.35]">
                “{recognition.quote}”
              </p>
              <footer className="mt-8">
                <p className="text-ink">{recognition.attribution}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  {recognition.attributionRole}
                </p>
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
