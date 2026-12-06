import type { Metadata } from "next";
import { Heart, Lightbulb, Target } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";
import { Heading, PageHeader, Section } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About — Learningspaze",
  description:
    "Learn about Learningspaze's mission to make studying friendlier and happier for students everywhere.",
};

const values = [
  {
    icon: Heart,
    title: "Empathy first",
    description:
      "We design for how students actually feel about studying, not just how they perform.",
  },
  {
    icon: Lightbulb,
    title: "Clarity over content",
    description:
      "More content isn't the goal — helping a student truly understand a concept is.",
  },
  {
    icon: Target,
    title: "Outcomes that matter",
    description:
      "Every feature we ship is judged by whether it measurably helps students learn.",
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Make learning friendlier, and happier."
        description="Learningspaze was founded on a simple belief: studying doesn't have to feel like a burden. It can feel like progress."
      />

      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
          <Reveal>
            <Heading eyebrow="Our story" title="Too scattered. Too much. We set out to fix both." />
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Learningspaze started with a question we kept hearing from
              students and parents alike: why does studying feel so hard to
              stick with? Two answers kept coming up: learning content is
              fragmented across books, notes, videos and apps, and there&apos;s
              simply too much of it. More content wasn&apos;t the fix — focus was. So we set out to build Smart Text Book, an AI-powered
              companion that meets students exactly where they are in a
              chapter, and helps them move forward with clarity instead of
              overwhelm.
            </p>
            <p>
              Today, we&apos;re building the tools around that experience —
              practice questions, progress tracking, and educator dashboards —
              all with the same goal: make learning feel friendlier, one
              chapter at a time.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section className="border-t border-border bg-surface">
        <Reveal>
          <Heading eyebrow="Values" title="What we value." />
        </Reveal>
        <StaggerContainer className="mt-14 grid gap-10 md:grid-cols-3">
          {values.map(({ icon: Icon, title, description }) => (
            <StaggerItem key={title} className="border-t border-foreground pt-6">
              <Icon size={22} strokeWidth={1.6} className="text-accent" />
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{description}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>
    </>
  );
}
