import type { Metadata } from "next";
import Accordion from "@/components/Accordion";
import Reveal from "@/components/motion/Reveal";
import PricingSection from "@/components/PricingSection";
import Button from "@/components/ui/Button";
import { Heading, PageHeader, Section } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Pricing — Learningspaze",
  description:
    "Simple, transparent pricing for Smart Text Book — for individual students and schools.",
};

const faqs = [
  {
    question: "Can I switch plans later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time from your account settings — changes apply from your next billing cycle.",
  },
  {
    question: "Is there a free trial on paid plans?",
    answer:
      "The Student plan includes a free trial period so you can explore every feature before you're billed.",
  },
  {
    question: "Do you offer discounts for schools?",
    answer:
      "Yes — our School plan is priced per institution based on student count. Reach out and we'll put together a custom quote.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major cards, UPI, and net banking for plans billed in India.",
  },
];

export default function Pricing() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Simple, transparent pricing."
        description="Start free, upgrade when you're ready, and move to a school plan whenever your institution needs it."
      />

      <Section>
        <PricingSection />
      </Section>

      <Section className="border-t border-border">
        <div className="grid gap-12 md:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <Heading
              eyebrow="FAQ"
              title="Frequently asked questions."
              description="Still deciding? Talk to us and we'll help you find the right plan."
            />
            <div className="mt-8">
              <Button href="/contact" variant="secondary">
                Contact us
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
