"use client";

import { Magnetic } from "@/components/Magnetic";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/lib/content";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { MouseEvent } from "react";

function ProjectCard({
  name,
  summary,
  stack,
  links,
  tag,
  index,
}: (typeof projects)[number] & { index: number }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const transform = useMotionTemplate`perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  function onMove(event: MouseEvent<HTMLElement>) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 7);
    rotateY.set((px - 0.5) * 9);
  }

  function onLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <Reveal delay={index * 0.06}>
      <motion.article
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={reduceMotion ? undefined : { transform }}
        className="group flex h-full flex-col rounded-[1.5rem] border border-line bg-bg-elev p-6 shadow-[var(--shadow)] transition-colors hover:border-accent/40 md:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
            {String(index + 1).padStart(2, "0")}
          </p>
          {tag ? (
            <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              {tag}
            </span>
          ) : null}
        </div>
        <h3 className="font-display mt-6 text-3xl tracking-tight text-ink">
          {name}
        </h3>
        <p className="mt-4 flex-1 text-[15px] leading-7 text-muted">{summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {stack.map((item) => (
            <li
              key={item}
              className="rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink"
              style={{ background: "var(--accent-soft)" }}
            >
              {item}
            </li>
          ))}
        </ul>
        {links.length > 0 ? (
          <div className="mt-7 flex flex-wrap gap-4">
            {links.map((link) => (
              <Magnetic key={link.href} strength={12}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent underline-offset-4 hover:underline"
                >
                  {link.label} ↗
                </a>
              </Magnetic>
            ))}
          </div>
        ) : null}
      </motion.article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-line px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="Selected work"
          title="Products built with care."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
