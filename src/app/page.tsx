import Image from "next/image";
import { ArrowRight, BookOpen, CheckCircle2, ClipboardList, Layers, RefreshCcw, Waves } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";
import Button from "@/components/ui/Button";
import { Container, Heading, Section, SIGNUP_URL } from "@/components/ui/Container";

const highlights = [
  {
    icon: ClipboardList,
    title: "AI Plan",
    description: "One plan pulls every chapter, note and task into a single, ordered path.",
  },
  {
    icon: BookOpen,
    title: "AI Learn",
    description: "Bite-sized lessons from their own textbook — only what this chapter needs.",
  },
  {
    icon: CheckCircle2,
    title: "AI Check",
    description: "Quick checks and quizzes show what's landed and what needs another look.",
  },
  {
    icon: RefreshCcw,
    title: "AI Correct",
    description: "Targeted feedback closes the gaps, so every round builds on the last.",
  },
];

const problems = [
  {
    icon: Layers,
    tag: "Problem 01",
    title: "Fragmented learning content",
    pain: "Textbooks, class notes, tuition sheets, videos and apps — every subject is scattered across a dozen places, and nothing connects.",
    answer: "Learning Spaze brings it all into one place, organized around the textbook your child already uses.",
  },
  {
    icon: Waves,
    tag: "Problem 02",
    title: "Information overload",
    pain: "More material isn't more learning. Endless resources leave students unsure what to study, and parents unsure what's working.",
    answer: "AI filters the noise and shows only what your child needs next — one clear step at a time.",
  },
];

const steps = [
  { n: "01", title: "Bring it together", body: "Add the textbook and chapter your child is studying — everything lives in one place." },
  { n: "02", title: "Focus on what matters", body: "AI picks the next most useful step, so there's never a pile of material to wade through." },
  { n: "03", title: "See real progress", body: "Clear insights show what's understood and where to spend time next." },
];

const plan = [
  { label: "Chapter 4 · Photosynthesis", state: "done" },
  { label: "Quick check · 8 questions", state: "done" },
  { label: "Revisit: light reactions", state: "now" },
  { label: "Chapter 5 · Respiration", state: "next" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]" />
        <Container className="relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
              One place. Only what matters.
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Less scattered. Less overwhelming. More learning.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Study material is fragmented across books, notes and apps — and
              there&apos;s far too much of it. Learning Spaze brings it into one
              place and focuses your child on what matters most.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={SIGNUP_URL}>
                Start free <ArrowRight size={16} />
              </Button>
              <Button href="/pricing" variant="secondary">
                See pricing
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted">Free Starter plan · No card required</p>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="rounded-2xl border border-border bg-background p-2 shadow-[0_1px_0_rgba(0,0,0,0.04),0_24px_48px_-24px_rgba(17,12,46,0.18)]">
              <div className="rounded-xl bg-surface p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted">Today&apos;s plan</p>
                    <p className="mt-1 font-semibold">Biology · Class 9</p>
                  </div>
                  <Image
                    src="/Highfive.png"
                    alt=""
                    width={720}
                    height={752}
                    className="h-14 w-auto"
                    priority
                  />
                </div>
                <ul className="mt-6 space-y-2">
                  {plan.map((p) => (
                    <li
                      key={p.label}
                      className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-sm ${
                        p.state === "now"
                          ? "border-accent/30 bg-accent-soft text-foreground"
                          : "border-border bg-background text-muted"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          p.state === "done"
                            ? "bg-foreground text-white"
                            : p.state === "now"
                              ? "border-2 border-accent"
                              : "border border-border"
                        }`}
                      >
                        {p.state === "done" && <CheckCircle2 size={12} />}
                      </span>
                      <span className={p.state === "done" ? "line-through decoration-border" : ""}>
                        {p.label}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <div className="flex justify-between text-xs text-muted">
                    <span>Chapter mastery</span>
                    <span className="font-mono">72%</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
                    <div className="h-full w-[72%] rounded-full bg-brand-gradient" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Problems */}
      <Section>
        <Reveal>
          <Heading
            eyebrow="The problem"
            title="Studying today is scattered and overwhelming."
            description="Two problems hold students back more than anything else. We built Learning Spaze to solve both."
          />
        </Reveal>
        <StaggerContainer className="mt-14 grid gap-6 md:grid-cols-2">
          {problems.map(({ icon: Icon, tag, title, pain, answer }) => (
            <StaggerItem key={title} className="flex flex-col rounded-xl border border-border bg-background p-8">
              <div className="flex items-center justify-between">
                <Icon size={24} strokeWidth={1.6} className="text-accent" />
                <span className="font-mono text-xs text-muted">{tag}</span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{pain}</p>
              <div className="mt-8 border-t border-border pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">Our answer</p>
                <p className="mt-2 leading-relaxed text-foreground">{answer}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Why */}
      <Section className="border-t border-border">
        <Reveal>
          <Heading
            eyebrow="How we cut through it"
            title="One focused loop for every chapter."
            description="Instead of more content, a clear path: Plan, Learn, Check, Correct — AI-assisted, student-driven."
          />
        </Reveal>
        <StaggerContainer className="mt-14 grid overflow-hidden rounded-xl border border-border sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, description }, i) => (
            <StaggerItem
              key={title}
              className={`bg-background p-8 transition-colors hover:bg-surface ${
                i > 0 ? "border-t border-border sm:border-t-0" : ""
              } ${i % 2 === 1 ? "sm:border-l" : ""} ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l" : ""
              } border-border`}
            >
              <Icon size={22} strokeWidth={1.6} className="text-accent" />
              <h3 className="mt-6 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* How it works */}
      <Section className="bg-surface">
        <Reveal>
          <Heading eyebrow="How it works" title="From scattered to focused in three steps." />
        </Reveal>
        <StaggerContainer className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((s) => (
            <StaggerItem key={s.n} className="border-t border-foreground pt-6">
              <span className="font-mono text-sm text-muted">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* CTA */}
      <Section>
        <Reveal className="relative overflow-hidden rounded-2xl bg-foreground px-8 py-16 text-white md:px-16">
          <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-gradient opacity-40 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Give your child one place to learn, and less to wade through.
              </h2>
              <p className="mt-4 text-white/70">
                We&apos;ll walk you through Smart Text Book and what we&apos;re building next.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="inverse">
                Book a demo
              </Button>
              <Button href={SIGNUP_URL} variant="inverse-ghost">
                Start free <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
