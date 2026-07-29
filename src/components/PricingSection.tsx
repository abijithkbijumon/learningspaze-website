"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import MotionLink from "@/components/motion/MotionLink";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";

const SIGNUP_URL = "http://learningspaze.in/siginup";

type Plan = {
  name: string;
  tagline: string;
  monthly: number | null;
  yearly: number | null;
  custom?: boolean;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
};

const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "Try Smart Text Book with one subject, on us.",
    monthly: 0,
    yearly: 0,
    features: [
      "1 subject",
      "Basic chapter breakdowns",
      "Limited practice questions",
      "Community support",
    ],
    ctaLabel: "Get started free",
    ctaHref: SIGNUP_URL,
  },
  {
    name: "Student",
    tagline: "Full access for one student, across every subject.",
    monthly: 299,
    yearly: 2499,
    featured: true,
    features: [
      "All subjects",
      "AI study assistant",
      "Practice & exam prep",
      "Progress & clarity insights",
      "Priority support",
    ],
    ctaLabel: "Start free trial",
    ctaHref: SIGNUP_URL,
  },
  {
    name: "School",
    tagline: "Bulk licensing and dashboards for institutions.",
    monthly: null,
    yearly: null,
    custom: true,
    features: [
      "Everything in Student",
      "Educator dashboards",
      "Bulk student licensing",
      "Dedicated onboarding & support",
    ],
    ctaLabel: "Contact sales",
    ctaHref: "/contact",
  },
];

export default function PricingSection() {
  const [yearly, setYearly] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-center gap-4">
        <span
          className={`text-sm font-medium transition-colors ${!yearly ? "text-foreground" : "text-muted"}`}
        >
          Monthly
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-label="Toggle yearly billing"
          onClick={() => setYearly((v) => !v)}
          className="relative h-7 w-14 shrink-0 rounded-full bg-brand-gradient p-1"
        >
          <motion.span
            animate={{ x: yearly ? 28 : 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="block h-5 w-5 rounded-full bg-white shadow"
          />
        </button>
        <span
          className={`text-sm font-medium transition-colors ${yearly ? "text-foreground" : "text-muted"}`}
        >
          Yearly <span className="text-accent">(save ~30%)</span>
        </span>
      </div>

      <StaggerContainer className="mt-12 grid gap-8 lg:grid-cols-3">
        {plans.map((plan) => (
          <StaggerItem
            key={plan.name}
            lift={false}
            className={`relative flex flex-col rounded-2xl border bg-surface p-8 shadow-sm ${
              plan.featured ? "border-accent shadow-lg lg:-translate-y-2" : "border-border"
            }`}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gradient px-4 py-1 text-xs font-semibold text-white">
                Most popular
              </span>
            )}

            <h3 className="text-lg font-semibold text-foreground">
              {plan.name}
            </h3>
            <p className="mt-2 text-sm text-muted">{plan.tagline}</p>

            <div className="mt-6">
              {plan.custom ? (
                <span className="text-3xl font-bold text-foreground">
                  Custom
                </span>
              ) : (
                <>
                  <span className="text-3xl font-bold text-foreground">
                    {plan.monthly === 0
                      ? "Free"
                      : `₹${yearly ? plan.yearly : plan.monthly}`}
                  </span>
                  {plan.monthly !== 0 && (
                    <span className="text-sm text-muted">
                      {" "}
                      /{yearly ? "yr" : "mo"}
                    </span>
                  )}
                </>
              )}
            </div>

            <ul className="mt-6 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-sm text-muted"
                >
                  <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                  {feature}
                </li>
              ))}
            </ul>

            <MotionLink
              href={plan.ctaHref}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`mt-8 rounded-lg px-6 py-3 text-center text-sm font-semibold ${
                plan.featured
                  ? "bg-brand-gradient text-white shadow-lg"
                  : "border border-border text-foreground"
              }`}
            >
              {plan.ctaLabel}
            </MotionLink>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
