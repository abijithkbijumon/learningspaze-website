"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, Undo2 } from "lucide-react";
import { useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function OverloadPile({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-8">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Without Learning Spaze</p>
      <p className="mt-2 text-lg font-semibold">
        <motion.span key={focused ? "1" : "12"} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="inline-block">
          {focused ? "1" : "12"}
        </motion.span>{" "}
        {focused ? "thing that matters tonight" : "things to study tonight"}
      </p>

      <ul className="mt-6 flex min-h-[148px] flex-wrap content-start gap-2" aria-label="A scattered pile of study material">
        <AnimatePresence mode="popLayout">
          {items
            .filter((_, i) => !focused || i === 0)
            .map((n, i) => (
              <motion.li
                layout={!reduce}
                key={n}
                className="cursor-default rounded-md border border-border bg-background px-2.5 py-1.5 text-xs text-muted"
                initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1, rotate: focused ? 0 : (i % 3) - 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 16, transition: { duration: 0.3, delay: i * 0.025 } }}
                whileHover={reduce ? undefined : { y: -2, rotate: 0 }}
                transition={{ duration: 0.4, ease }}
              >
                {n}
              </motion.li>
            ))}
        </AnimatePresence>
      </ul>

      <div className="relative mt-auto flex items-center justify-between gap-4 pt-6">
        <p className="text-sm text-muted">{focused ? "Everything else can wait." : "Where do you even start?"}</p>
        <motion.button
          type="button"
          onClick={() => setFocused((f) => !f)}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
        >
          {focused ? <Undo2 size={15} /> : <Sparkles size={15} />}
          {focused ? "Show the pile" : "Cut it down"}
        </motion.button>
      </div>
    </div>
  );
}
