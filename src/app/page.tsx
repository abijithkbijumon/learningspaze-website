import { ArrowRight } from "lucide-react";
import Convergence from "@/components/home/Convergence";
import OverloadPile from "@/components/home/OverloadPile";
import Reveal from "@/components/motion/Reveal";
import SplitWords from "@/components/motion/SplitWords";
import CheckList from "@/components/home/CheckList";
import Spotlight from "@/components/home/Spotlight";
import StepsTimeline from "@/components/home/StepsTimeline";
import Button from "@/components/ui/Button";
import { Container, Heading, Section, SIGNUP_URL } from "@/components/ui/Container";

const noise = [
  "Ch. 4 textbook PDF", "Teacher's slides (v2)", "Tuition worksheet 7", "YouTube: photosynthesis in 10 min",
  "Group chat: 'imp questions??'", "Revision app streak", "Sample paper 2023", "Sample paper 2024",
  "Notes photo from a friend", "Another explainer video", "Flashcards app", "Extra reference book",
];

const steps = [
  { n: "01", title: "Bring it together", body: "Add the textbook and chapter your child is studying — everything lives in one place." },
  { n: "02", title: "Focus on what matters", body: "AI picks the next most useful step, so there's never a pile of material to wade through." },
  { n: "03", title: "See real progress", body: "Clear insights show what's understood and where to spend time next." },
];

export default function Home() {
  return (
    <>
      {/* Hero — fragmented → unified */}
      <Spotlight className="border-b border-border">
        <Container className="relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs text-muted">
              <span className="relative flex h-1.5 w-1.5"><span className="absolute inset-0 animate-ping rounded-full bg-accent-2 opacity-70" /><span className="relative h-1.5 w-1.5 rounded-full bg-accent-2" /></span>
              One place. Only what matters.
            </p>
            <h1 className="mt-6 max-w-[16ch] text-4xl font-semibold leading-[1.05] tracking-tight [text-wrap:balance] sm:text-5xl md:text-6xl">
              <SplitWords text="All your learning," />{" "}
              <SplitWords text="in one place." delay={0.2} className="text-brand-gradient text-shimmer" />
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Textbooks, notes, tuition sheets, videos, apps — study material is
              scattered everywhere, and there&apos;s far too much of it. Learning
              Spaze pulls it together and shows your child just the next step.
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

          <Reveal delay={0.1}>
            <Convergence />
          </Reveal>
        </Container>
      </Spotlight>

      {/* Information overload — before / after */}
      <Section>
        <Reveal>
          <Heading
            eyebrow="Information overload"
            title="More material isn't more learning."
            description="When everything looks important, nothing gets done. We cut the pile down to the one thing that moves your child forward."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <OverloadPile items={noise} />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col rounded-2xl border border-accent/30 transition-shadow duration-300 hover:shadow-[0_32px_64px_-28px_rgba(82,48,201,0.5)] bg-background p-8 shadow-[0_24px_48px_-28px_rgba(82,48,201,0.35)]">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">With Learning Spaze</p>
            <p className="mt-2 text-lg font-semibold">1 next step</p>
            <div className="next-card mt-6 rounded-xl bg-accent-soft p-5">
              <p className="flex items-center gap-2 text-xs text-muted"><span className="relative flex h-2 w-2"><span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" /><span className="relative h-2 w-2 rounded-full bg-accent" /></span>Up next · 15 min</p>
              <p className="mt-1 text-lg font-semibold">Revisit: light reactions</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                From their own textbook, Ch. 4 — because the last quick check showed this one hasn&apos;t landed yet.
              </p>
            </div>
            <CheckList items={["Pulled from the textbook they already use", "Chosen by what they actually got wrong", "Everything else waits — out of sight"]} />
          </Reveal>
        </div>
      </Section>

      {/* How it works */}
      <Section className="border-t border-border">
        <Reveal>
          <Heading eyebrow="How it works" title="From scattered to focused in three steps." />
        </Reveal>
        <StepsTimeline steps={steps} />
      </Section>

      {/* CTA */}
      <Section>
        <Reveal className="relative overflow-hidden rounded-2xl bg-foreground px-8 py-16 text-white md:px-16">
          <div aria-hidden className="cta-glow absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-gradient opacity-40 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                <SplitWords inView text="Give your child one place to learn, and less to wade through." />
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
