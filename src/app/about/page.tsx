import type { Metadata } from "next";
import { Heart, Lightbulb, Target } from "lucide-react";
import HeroBlobs from "@/components/motion/HeroBlobs";
import Reveal from "@/components/motion/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";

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
      <section className="relative overflow-hidden bg-brand-gradient">
        <HeroBlobs />
        <Reveal className="relative mx-auto max-w-4xl px-6 py-20 text-center text-white">
          <h1 className="text-4xl font-bold md:text-5xl">
            Make learning… friendlier, happier
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            Learningspaze was founded on a simple belief: studying doesn&apos;t
            have to feel like a burden. It can feel like progress.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20">
        <Reveal>
          <h2 className="text-2xl font-bold text-foreground">Our story</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Learningspaze started with a question we kept hearing from
            students and parents alike: why does studying feel so hard to
            stick with? The answer wasn&apos;t more content — it was better
            support. So we set out to build Smart Text Book, an AI-powered
            companion that meets students exactly where they are in a
            chapter, and helps them move forward with clarity instead of
            overwhelm.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 leading-relaxed text-muted">
            Today, we&apos;re building the tools around that experience —
            practice questions, progress tracking, and educator dashboards —
            all with the same goal: make learning feel friendlier, one
            chapter at a time.
          </p>
        </Reveal>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="text-center text-2xl font-bold text-foreground">
              What we value
            </h2>
          </Reveal>
          <StaggerContainer className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map(({ icon: Icon, title, description }) => (
              <StaggerItem
                key={title}
                className="rounded-2xl border border-border bg-surface p-7 text-center shadow-sm"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-muted">{description}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
