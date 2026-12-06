"use client";

import { motion, useReducedMotion } from "framer-motion";

type Step = { n: string; title: string; body: string };
const ease = [0.22, 1, 0.36, 1] as const;

/** Three steps on a line that draws itself across, lighting each node as it passes. */
export default function StepsTimeline({ steps }: { steps: Step[] }) {
  const reduce = useReducedMotion();
  const lineTime = 1.4;

  return (
    <div className="relative mt-14">
      {/* Track + drawn line (desktop: horizontal) */}
      <div aria-hidden className="absolute left-0 right-0 top-[11px] hidden h-px bg-border md:block" />
      <motion.div
        aria-hidden
        className="absolute left-0 right-0 top-[11px] hidden h-px origin-left bg-brand-gradient md:block"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: lineTime, ease }}
      />
      <div className="grid gap-10 md:grid-cols-3">
        {steps.map((s, i) => {
          const at = (lineTime * i) / steps.length;
          return (
            <motion.div
              key={s.n}
              className="group relative pl-10 md:pl-0"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.6, delay: at, ease }}
              whileHover={reduce ? undefined : { y: -2 }}
            >
              <motion.span
                aria-hidden
                className="absolute left-0 top-0 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-border bg-background md:relative"
                initial={reduce ? false : { scale: 0.6 }}
                whileInView={{ scale: 1, borderColor: "var(--accent)" }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ type: "spring", stiffness: 300, damping: 14, delay: at + 0.15 }}
              >
                <span className="h-2 w-2 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
                {!reduce && (
                  <motion.span
                    className="absolute inset-0 rounded-full border border-accent"
                    animate={{ scale: [1, 1.9], opacity: [0.6, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: at + 1, ease: "easeOut" }}
                  />
                )}
              </motion.span>
              <p className="mt-0 font-mono text-sm text-muted transition-colors group-hover:text-accent md:mt-6">{s.n}</p>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
