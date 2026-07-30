import { BookOpen, ClipboardList, RefreshCcw, CheckCircle2 } from "lucide-react";
import HeroBlobs from "@/components/motion/HeroBlobs";
import MotionLink from "@/components/motion/MotionLink";
import Reveal from "@/components/motion/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";
import SuccessHighlight from "@/components/SuccessHighlight";

const highlights = [
  {
    icon: ClipboardList,
    title: "AI Plan",
    description:
      "We map out a personalized study plan tailored to your pace and goals.",
  },
  {
    icon: BookOpen,
    title: "AI Learn",
    description:
      "Work through interactive, AI-guided lessons built from your own textbook.",
  },
  {
    icon: CheckCircle2,
    title: "AI Check",
    description:
      "Quick checks and quizzes confirm what's landed and what needs another look.",
  },
  {
    icon: RefreshCcw,
    title: "AI Correction",
    description:
      "Targeted feedback closes the gaps, so every round of learning builds on the last.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-gradient">
        <HeroBlobs />
        <div className="relative flex max-w-6xl flex-col items-start pl-[1.65rem] pr-6 pt-0 pb-20 text-left text-[#cfd3dc] md:pb-28">
          <Reveal className="w-full">
            <h1 className="pt-[1.725rem] text-[1.6875rem] font-semibold leading-tight tracking-tight sm:text-[2.025rem] md:pt-[2.3rem] md:text-[2.7rem] lg:text-[3.375rem] max-w-none">
              Unlocking your child&apos;s fullest
              <br />
              potential - invest time
              <br />
              where it matters most
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-[46px] flex flex-wrap items-baseline gap-x-2 font-[family-name:var(--font-caveat)] text-[2.25rem] font-bold text-[#cfd3dc] md:text-[2.8125rem]">
              <span>We help in your child learninig</span>
              <SuccessHighlight />
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap items-center justify-start gap-4">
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
            Why Learning Space
          </h2>
          <p className="mt-4 text-muted">
            Every student moves through the same four-stage journey with us:
            AI Plan, AI Learn, AI Check, AI Correction.
          </p>
        </Reveal>

        <StaggerContainer className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, description }) => (
            <StaggerItem
              key={title}
              className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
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
