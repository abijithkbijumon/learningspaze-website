"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import { SIGNUP_URL } from "@/components/ui/Container";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";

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
      <div className="flex justify-start">
        <div role="group" aria-label="Billing period" className="inline-flex rounded-lg border border-border bg-surface p-1 text-sm">
          {[
            { label: "Monthly", value: false },
            { label: "Yearly · save ~30%", value: true },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              aria-pressed={yearly === opt.value}
              onClick={() => setYearly(opt.value)}
              className="relative h-9 rounded-md px-4 font-medium"
            >
              {yearly === opt.value && (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-md border border-border bg-background shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className={`relative ${yearly === opt.value ? "text-foreground" : "text-muted"}`}>
                {opt.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <StaggerContainer className="mt-10 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <StaggerItem
            key={plan.name}
            className={`relative flex flex-col rounded-xl border p-8 ${
              plan.featured ? "border-foreground bg-foreground text-white" : "border-border bg-background"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{plan.name}</h3>
              {plan.featured && (
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium">
                  Most popular
                </span>
              )}
            </div>
            <p className={`mt-2 text-sm ${plan.featured ? "text-white/70" : "text-muted"}`}>
              {plan.tagline}
            </p>

            <div className="mt-8 flex items-baseline gap-1">
              <span className="text-4xl font-semibold tracking-tight">
                {plan.custom
                  ? "Custom"
                  : plan.monthly === 0
                    ? "Free"
                    : `₹${yearly ? plan.yearly : plan.monthly}`}
              </span>
              {!plan.custom && plan.monthly !== 0 && (
                <span className={`text-sm ${plan.featured ? "text-white/60" : "text-muted"}`}>
                  /{yearly ? "yr" : "mo"}
                </span>
              )}
            </div>

            <ul className={`mt-8 flex-1 space-y-3 border-t pt-8 ${plan.featured ? "border-white/15" : "border-border"}`}>
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className={`flex items-start gap-3 text-sm ${plan.featured ? "text-white/85" : "text-muted"}`}
                >
                  <Check size={16} className={`mt-0.5 shrink-0 ${plan.featured ? "text-white" : "text-accent"}`} />
                  {feature}
                </li>
              ))}
            </ul>

            <Button
              href={plan.ctaHref}
              variant={plan.featured ? "inverse" : "secondary"}
              className="mt-10 w-full"
            >
              {plan.ctaLabel}
            </Button>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
