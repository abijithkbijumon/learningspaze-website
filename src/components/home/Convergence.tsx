"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { BookOpen, CheckCircle2, FileText, MessageCircle, NotebookPen, PlayCircle, Smartphone } from "lucide-react";

/* Scattered sources (before) — positioned around the edge of the stage */
const sources = [
  { icon: BookOpen, label: "Textbook", x: "2%", y: "4%", r: -6 },
  { icon: NotebookPen, label: "Class notes", x: "36%", y: "0%", r: 4 },
  { icon: FileText, label: "Worksheets", x: "64%", y: "6%", r: -3 },
  { icon: PlayCircle, label: "Videos", x: "4%", y: "88%", r: 5 },
  { icon: MessageCircle, label: "Group chats", x: "37%", y: "93%", r: -4 },
  { icon: Smartphone, label: "Apps", x: "72%", y: "87%", r: 3 },
];

const plan = ["Photosynthesis · recap", "Revisit: light reactions", "Quick check · 6 questions", "Fix: 2 missed answers"];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Convergence() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);

  // Step through the plan so the card reads as a live, moving path.
  useEffect(() => {
    if (reduce || paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % plan.length), 3000);
    return () => clearInterval(t);
  }, [reduce, paused]);

  return (
    <div className="relative mx-auto aspect-[1/1.05] w-full max-w-[520px]" role="img" aria-label="Scattered study material — textbook, notes, tuition sheets, videos, chats and apps — flowing into one focused plan">
      {/* Converging lines */}
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {sources.map((s, i) => (
          <motion.line
            key={s.label}
            x1={parseFloat(s.x) + 10}
            y1={parseFloat(s.y) + 4}
            x2={50}
            y2={50}
            stroke="var(--accent)"
            strokeOpacity={0.18}
            strokeWidth={0.3}
            strokeDasharray="1 1.2"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.5 + i * 0.06, ease }}
          />
        ))}
        {!reduce &&
          sources.map((s, i) => (
            <motion.circle
              key={`pulse-${s.label}`}
              r={0.9}
              fill="var(--accent-2)"
              initial={{ cx: parseFloat(s.x) + 10, cy: parseFloat(s.y) + 4, opacity: 0 }}
              animate={{ cx: [parseFloat(s.x) + 10, 50], cy: [parseFloat(s.y) + 4, 50], opacity: [0, 1, 0] }}
              transition={{ duration: 2.4, delay: 1.4 + i * 0.45, repeat: Infinity, repeatDelay: 0.6, ease: "easeIn" }}
            />
          ))}
      </svg>

      {/* Scattered chips */}
      {sources.map(({ icon: Icon, label, x, y, r }, i) => (
        <motion.div
          key={label}
          aria-hidden
          className="absolute flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs text-muted shadow-sm"
          style={{ left: x, top: y }}
          initial={reduce ? false : { opacity: 0, rotate: r * 2, scale: 0.9 }}
          animate={reduce ? { opacity: 0.85, rotate: r } : { opacity: 0.85, rotate: r, scale: 1, y: [0, i % 2 ? -5 : 5, 0] }}
          transition={{
            duration: 0.6,
            delay: i * 0.06,
            ease,
            y: { duration: 3.2 + (i % 3) * 0.4, repeat: Infinity, ease: "easeInOut", delay: 1 + i * 0.2 },
          }}
        >
          <Icon size={14} strokeWidth={1.6} />
          {label}
        </motion.div>
      ))}

      {/* The one place */}
      <motion.div
        className="absolute left-1/2 top-1/2 w-[78%] max-w-[360px] -translate-x-1/2 -translate-y-1/2"
        initial={reduce ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.9, ease }}
      >
        <div aria-hidden className="absolute -inset-6 rounded-[28px] bg-brand-gradient opacity-[0.12] blur-2xl" />
        <div className="relative rounded-2xl border border-border bg-background p-5 shadow-[0_24px_48px_-24px_rgba(17,12,46,0.25)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">One place</p>
          <p className="mt-1 font-semibold">Biology · Chapter 4</p>
          <ul className="mt-4 space-y-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {plan.map((label, i) => {
              const state = i < active ? "done" : i === active ? "now" : "next";
              return (
                <li
                  key={label}
                  className={`relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] transition-colors duration-300 ${
                    state === "now" ? "font-medium text-foreground" : "text-muted"
                  }`}
                >
                  {state === "now" && (
                    <motion.span
                      layoutId="plan-now"
                      className="absolute inset-0 rounded-lg bg-accent-soft"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span
                    className={`relative flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                      state === "done" ? "bg-foreground text-white" : state === "now" ? "border-2 border-accent" : "border border-border"
                    }`}
                  >
                    <AnimatePresence>
                      {state === "done" && (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                          <CheckCircle2 size={10} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                  <span className={`relative ${state === "done" ? "line-through decoration-border" : ""}`}>{label}</span>
                  {state === "now" && (
                    <motion.span
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="relative ml-auto font-mono text-[10px] text-accent"
                    >
                      NOW
                    </motion.span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
