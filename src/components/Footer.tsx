import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/motion/Reveal";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="h-1 bg-brand-gradient" />
      <Reveal
        y={16}
        className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-4"
      >
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient font-bold text-white">
              L
            </span>
            <span className="font-[family-name:var(--font-caveat)] text-xl font-bold text-foreground">
              learning spaze
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm text-muted">
            We build AI-powered learning products — like Smart Text Book —
            that make studying friendlier and happier for students.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Company</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>
              <Link href="/about" className="hover:text-accent">
                About
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="hover:text-accent">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-accent">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-accent" />
              hello@learningspaze.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-accent" />
              +91 00000 00000
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-accent" />
              Kerala, India
            </li>
          </ul>
        </div>
      </Reveal>

      <div className="border-t border-border px-6 py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} Learningspaze. All rights reserved.
      </div>
    </footer>
  );
}
