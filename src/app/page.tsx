import { BookOpen, ClipboardList, RefreshCcw, CheckCircle2 } from "lucide-react";
import HeroBlobs from "@/components/motion/HeroBlobs";
import MotionLink from "@/components/motion/MotionLink";
import Reveal from "@/components/motion/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";

const highlights = [
  {
    icon: ClipboardList,
    title: "Plan",
    description:
      "We map out a personalized study plan tailored to your pace and goals.",
  },
  {
    icon: BookOpen,
    title: "Learn",
    description:
      "Work through interactive, AI-guided lessons built from your own textbook.",
  },
  {
    icon: CheckCircle2,
    title: "Check",
    description:
      "Quick checks and quizzes confirm what's landed and what needs another look.",
  },
  {
    icon: RefreshCcw,
    title: "Correction",
    description:
      "Targeted feedback closes the gaps, so every round of learning builds on the last.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-gradient">
        <HeroBlobs />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center text-white md:py-32">
          <Reveal>
            <span className="rounded-full bg-white/15 px-4 py-1 text-sm font-medium tracking-wide">
              Learning, made friendlier
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
              We build learning products students actually enjoy using
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl text-lg text-white/90">
              Learningspaze combines AI, thoughtful design, and real classroom
              insight to make studying happier — starting with Smart Text
              Book.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <MotionLink
                href="/contact"
                whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.96 }}
                className="rounded-lg border border-white/40 px-6 py-3 font-semibold text-white"
              >
                Talk to us
              </MotionLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-foreground">
            Why Learningspaze
          </h2>
          <p className="mt-4 text-muted">
            Every student moves through the same four-stage journey with us:
            Plan, Learn, Check, Correction.
          </p>
        </Reveal>

        <StaggerContainer className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, description }) => (
            <StaggerItem
              key={title}
              className="rounded-2xl border border-border bg-white p-6 shadow-sm"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient text-white">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm text-muted">{description}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      <section className="bg-surface">
        <Reveal className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-20 text-center">
          <h2 className="max-w-2xl text-3xl font-bold text-foreground">
            Ready to see what friendlier learning looks like?
          </h2>
          <p className="max-w-xl text-muted">
            Get in touch and we&apos;ll walk you through Smart Text Book and
            what we&apos;re building next.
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
