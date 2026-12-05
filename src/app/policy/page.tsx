import type { Metadata } from "next";
import Reveal from "@/components/motion/Reveal";
import { PageHeader, Section } from "@/components/ui/Container";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const metadata: Metadata = {
  title: "Policies — Learningspaze",
  description:
    "Learningspaze's policies, including our Privacy Policy and how we handle your data.",
};

type PolicySection = { heading: string; body: string[] };
type Policy = { id: string; title: string; updated: string; sections: PolicySection[] };

const policies: Policy[] = [
  {
    id: "privacy-policy",
    title: "Privacy Policy",
    updated: "30 July 2026",
    sections: [
      {
        heading: "Information we collect",
        body: [
          "We collect information you give us directly, such as your name, email address, and phone number when you sign up, contact us, or use Smart Text Book.",
          "We also collect limited usage data — like which chapters and features you interact with — to help us improve the product and personalize your learning experience.",
        ],
      },
      {
        heading: "How we use your information",
        body: [
          "We use your information to provide and improve our services, communicate with you about your account, and personalize study plans and recommendations.",
          "We do not sell your personal information to third parties.",
        ],
      },
      {
        heading: "Data sharing",
        body: [
          "We may share information with service providers who help us run Learningspaze — such as hosting and analytics providers — under agreements that require them to protect your data.",
          "We may also disclose information if required by law or to protect the rights and safety of our users.",
        ],
      },
      {
        heading: "Data security",
        body: [
          "We use reasonable technical and organizational measures to protect your information. No method of transmission or storage is completely secure, so we can't guarantee absolute security.",
        ],
      },
      {
        heading: "Children's privacy",
        body: [
          "Smart Text Book is designed for students, and we take extra care with data from younger users. Where a student is a minor, we expect a parent or guardian to review this policy and consent to the account being created.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You can request to access, update, or delete your personal information at any time by contacting us using the details below.",
        ],
      },
      {
        heading: "Changes to this policy",
        body: [
          "We may update this policy from time to time. We'll update the date above whenever we make changes, and significant updates will be communicated to you directly.",
        ],
      },
      {
        heading: "Contact us",
        body: [
          "If you have questions about this policy or how we handle your data, reach out at hello@learningspaze.com.",
        ],
      },
    ],
  },
];

export default function PolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Policies"
        title="How we handle your data."
        description="Everything you need to know about how Learningspaze handles your data and what you can expect from us."
      />

      <Section>
        {policies.map((policy) => (
          <div
            key={policy.id}
            id={policy.id}
            className="grid scroll-mt-24 gap-12 lg:grid-cols-[220px_1fr]"
          >
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <p className="text-sm font-medium">{policy.title}</p>
              <p className="mt-1 text-xs text-muted">Last updated {policy.updated}</p>
              <nav aria-label={`${policy.title} sections`} className="mt-6 hidden lg:block">
                <ul className="space-y-1 border-l border-border">
                  {policy.sections.map((section) => (
                    <li key={section.heading}>
                      <a
                        href={`#${slug(section.heading)}`}
                        className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-foreground hover:text-foreground"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <Reveal className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight">{policy.title}</h2>
              <div className="mt-10 divide-y divide-border">
                {policy.sections.map((section) => (
                  <div key={section.heading} id={slug(section.heading)} className="scroll-mt-24 py-8 first:pt-0">
                    <h3 className="text-lg font-semibold">{section.heading}</h3>
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        ))}
      </Section>
    </>
  );
}
