import Image from "next/image";
import Link from "next/link";
import { Container, SIGNUP_URL } from "@/components/ui/Container";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/pricing", label: "Pricing" },
      { href: SIGNUP_URL, label: "Sign up" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/policy", label: "Privacy policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="grid gap-12 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/LS logo.png" alt="" width={596} height={418} className="h-7 w-auto" />
            <span className="font-semibold tracking-tight">Learning Spaze</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            One place to learn, only what matters — AI-assisted learning that ends fragmented content and information overload.
            Made in Kerala, India.
          </p>
          <a
            href="mailto:hello@learningspaze.com"
            className="mt-4 inline-block text-sm text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
          >
            hello@learningspaze.com
          </a>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-medium text-foreground">{col.title}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-muted transition-colors hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="border-t border-border py-6 text-xs text-muted">
        © {new Date().getFullYear()} Learningspaze. All rights reserved.
      </Container>
    </footer>
  );
}
