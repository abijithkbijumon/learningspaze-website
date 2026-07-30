import type { Metadata } from "next";
import HeroBlobs from "@/components/motion/HeroBlobs";
import Reveal from "@/components/motion/Reveal";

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
      <section className="relative overflow-hidden bg-brand-gradient">
        <HeroBlobs />
        <Reveal className="relative mx-auto max-w-4xl px-6 py-20 text-center text-white">
          <h1 className="text-4xl font-bold md:text-5xl">Policies</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            Everything you need to know about how Learningspaze handles your
            data and what you can expect from us.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20">
        {policies.length > 1 && (
          <Reveal className="mb-12 flex flex-wrap gap-3">
            {policies.map((policy) => (
              <a
                key={policy.id}
                href={`#${policy.id}`}
                className="rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground"
              >
                {policy.title}
              </a>
            ))}
          </Reveal>
        )}

        {policies.map((policy, index) => (
          <div
            key={policy.id}
            id={policy.id}
            className={`scroll-mt-24 ${index > 0 ? "mt-16" : ""}`}
          >
            <Reveal delay={index * 0.05}>
              <h2 className="text-2xl font-bold text-foreground">
                {policy.title}
              </h2>
              <p className="mt-1 text-sm text-muted">
                Last updated: {policy.updated}
              </p>

              <div className="mt-8 space-y-8">
                {policy.sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="font-semibold text-foreground">
                      {section.heading}
                    </h3>
                    {section.body.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-2 leading-relaxed text-muted"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        ))}
      </section>
    </>
  );
}
