"use client";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { experience } from "@/lib/content";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

export function Experience() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.35"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    restDelta: 0.001,
  });
  const scaleY = useTransform(progress, [0, 1], [0, 1]);

  return (
    <section
      ref={ref}
      id="experience"
      className="scroll-mt-24 border-t border-line px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="A decade of shipping software."
        />

        <div className="relative">
          <div className="absolute bottom-0 left-[7px] top-2 w-px bg-line md:left-[11px]" />
          <motion.div
            className="absolute left-[7px] top-2 w-px origin-top bg-accent md:left-[11px]"
            style={{
              scaleY: reduceMotion ? 1 : scaleY,
              height: "100%",
            }}
            aria-hidden="true"
          />

          <ol className="space-y-14 md:space-y-16">
            {experience.map((item, index) => (
              <li key={item.company} className="relative pl-10 md:pl-14">
                <span className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border border-accent bg-bg md:h-[23px] md:w-[23px]" />
                <Reveal delay={index * 0.05}>
                  <div className="grid gap-4 md:grid-cols-[220px_1fr] md:gap-10">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                        {item.dates}
                      </p>
                      {item.location ? (
                        <p className="mt-2 text-sm text-muted">{item.location}</p>
                      ) : null}
                    </div>
                    <div>
                      <h3 className="font-display text-3xl tracking-tight text-ink">
                        {item.company}
                      </h3>
                      <ul className="mt-3 space-y-1">
                        {item.roles.map((role) => (
                          <li key={role.title} className="text-ink">
                            <span>{role.title}</span>
                            <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted md:ml-2 md:mt-0 md:inline">
                              {role.dates}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <ul className="mt-5 space-y-3 text-[15px] leading-7 text-muted">
                        {item.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
