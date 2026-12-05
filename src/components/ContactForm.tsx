"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-border bg-surface p-8 text-center shadow-sm"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-white"
          >
            <CheckCircle2 size={28} />
          </motion.span>
          <p className="mt-4 text-lg font-semibold text-foreground">
            Thanks for reaching out!
          </p>
          <p className="mt-2 text-sm text-muted">
            We&apos;ve received your message and will get back to you soon.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
          onSubmit={handleSubmit}
          className="rounded-xl border border-border bg-surface p-6 md:p-8"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-foreground"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 outline-none transition-[border-color,box-shadow] placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-foreground"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 outline-none transition-[border-color,box-shadow] placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10"
              />
            </div>
          </div>

          <div className="mt-6">
            <label
              htmlFor="subject"
              className="block text-sm font-medium text-foreground"
            >
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              placeholder="What's this about?"
              className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 outline-none transition-[border-color,box-shadow] placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10"
            />
          </div>

          <div className="mt-6">
            <label
              htmlFor="message"
              className="block text-sm font-medium text-foreground"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell us how we can help"
              className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-4 py-3 outline-none transition-[border-color,box-shadow] placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/10"
            />
          </div>

          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            className="mt-8 w-full h-11 rounded-lg bg-foreground px-6 text-sm font-medium text-white transition-colors hover:bg-accent sm:w-auto"
          >
            Send message
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
