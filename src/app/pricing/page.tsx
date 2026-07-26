import type { Metadata } from "next";
import Accordion from "@/components/Accordion";
import HeroBlobs from "@/components/motion/HeroBlobs";
import MotionLink from "@/components/motion/MotionLink";
import Reveal from "@/components/motion/Reveal";
import PricingSection from "@/components/PricingSection";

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
      <section className="relative overflow-hidden bg-brand-gradient">
        <HeroBlobs />
        <Reveal className="relative mx-auto max-w-4xl px-6 py-20 text-center text-white">
          <h1 className="text-4xl font-bold md:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            Start free, upgrade when you&apos;re ready, and move to a school
            plan whenever your institution needs it.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <PricingSection />
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Reveal className="text-center">
            <h2 className="text-3xl font-bold text-foreground">
              Frequently asked questions
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <Reveal className="flex flex-col items-center gap-6">
          <h2 className="max-w-2xl text-3xl font-bold text-foreground">
            Still deciding?
          </h2>
          <p className="max-w-xl text-muted">
            Talk to us and we&apos;ll help you find the right plan for how
            you study.
          </p>
          <MotionLink
            href="/contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-lg bg-brand-gradient px-8 py-3 font-semibold text-white shadow-lg"
          >
            Contact us
          </MotionLink>
        </Reveal>
      </section>
    </>
  );
}
