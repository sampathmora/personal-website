"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduceMotion) {
    return (
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-px bg-accent/70"
        aria-hidden="true"
      />
    );
  }

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-px origin-left bg-accent"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
