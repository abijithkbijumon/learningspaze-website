"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function CheckList({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  return (
    <ul className="mt-6 space-y-2 text-sm text-muted">
      {items.map((t, i) => (
        <motion.li
          key={t}
          className="flex items-center gap-2"
          initial={reduce ? false : { opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 + i * 0.15 }}
        >
          <motion.span
            className="inline-flex"
            initial={reduce ? false : { scale: 0, rotate: -90 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 400, damping: 15, delay: 0.4 + i * 0.15 }}
          >
            <CheckCircle2 size={16} className="shrink-0 text-accent" />
          </motion.span>
          {t}
        </motion.li>
      ))}
    </ul>
  );
}
