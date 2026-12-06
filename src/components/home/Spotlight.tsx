"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { ReactNode } from "react";

/** Section wrapper with a soft accent glow that follows the pointer over the dot grid. */
export default function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(30), { stiffness: 120, damping: 20 });
  const y = useSpring(useMotionValue(30), { stiffness: 120, damping: 20 });
  const bg = useMotionTemplate`radial-gradient(420px circle at ${x}% ${y}%, rgba(82,48,201,0.10), transparent 70%)`;
  const mask = useMotionTemplate`radial-gradient(360px circle at ${x}% ${y}%, black, transparent 75%)`;

  return (
    <section
      className={`relative overflow-hidden ${className}`}
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width) * 100);
        y.set(((e.clientY - r.top) / r.height) * 100);
      }}
    >
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
      {!reduce && (
        <>
          <motion.div aria-hidden className="bg-grid-accent absolute inset-0" style={{ maskImage: mask, WebkitMaskImage: mask }} />
          <motion.div aria-hidden className="absolute inset-0" style={{ background: bg }} />
        </>
      )}
      {children}
    </section>
  );
}
