import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/motion/Reveal";
import { Heading, PageHeader, Section } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact — Learningspaze",
  description:
    "Get in touch with Learningspaze to learn more about Smart Text Book or request a demo.",
};

const contactDetails = [
  { icon: Mail, label: "Email", value: "hello@learningspaze.com", href: "mailto:hello@learningspaze.com" },
  { icon: MapPin, label: "Location", value: "Kerala, India", href: undefined },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch."
        description="Questions about Smart Text Book, partnership ideas, or a demo for your school? We'd love to hear from you."
      />

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <Heading title="Talk to the team." description="We usually reply within one working day." />
            <dl className="mt-10 divide-y divide-border border-y border-border">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 py-5">
                  <Icon size={18} strokeWidth={1.6} className="text-accent" />
                  <dt className="w-20 text-sm text-muted">{label}</dt>
                  <dd className="text-sm font-medium">
                    {href ? (
                      <a href={href} className="underline decoration-border underline-offset-4 hover:decoration-foreground">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
