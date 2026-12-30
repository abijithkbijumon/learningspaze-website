import type { Metadata } from "next";
import { Container, Heading } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Demo — Learningspaze",
  description: "Watch how Smartbook takes a student from a chapter's PDF to being ready for the exam.",
};

// The film is demo/smartbook-demo-full-v3.mp4 of the project folder, made smaller for the web.
export default function Demo() {
  return (
    <Container className="py-12 md:py-16">
      <Heading
        as="h1"
        eyebrow="Demo"
        title="See Smartbook at work."
        description="From uploading a chapter to planning the whole term. 17 minutes, with sound and subtitles."
      />
      <video
        className="mt-10 aspect-video w-full rounded-xl border border-border bg-foreground"
        src="/demo/smartbook-demo.mp4"
        poster="/demo/poster.jpg"
        aria-label="Smartbook demo video"
        controls
        playsInline
        preload="metadata"
      />
    </Container>
  );
}
