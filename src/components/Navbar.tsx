"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import MotionLink from "@/components/motion/MotionLink";

const links = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/policy", label: "Policy" },
  { href: "/contact", label: "Contact" },
];

const SIGNUP_URL = "http://learningspaze.in/siginup";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-background/80 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "border-border shadow-sm" : "border-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-[padding] duration-300 ${
          scrolled ? "py-3" : "py-4"
        }`}
      >
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/LS logo.png"
            alt="Learning Spaze logo"
            width={596}
            height={418}
            className="h-[2.7rem] w-auto"
            priority
          />
          <span className="font-[family-name:var(--font-caveat)] text-[1.8rem] font-bold text-foreground">
            learning spaze
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-2 text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-brand-gradient transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <MotionLink
            href="/contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground"
          >
            Get in touch
          </MotionLink>

          <MotionLink
            href={SIGNUP_URL}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-lg bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-lg"
          >
            Sign Up
          </MotionLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="text-foreground md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-surface hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-lg border border-border px-3 py-2 text-center text-sm font-semibold text-foreground"
              >
                Get in touch
              </Link>
              <Link
                href={SIGNUP_URL}
                onClick={() => setOpen(false)}
                className="rounded-lg bg-brand-gradient px-3 py-2 text-center text-sm font-semibold text-white"
              >
                Sign Up
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
