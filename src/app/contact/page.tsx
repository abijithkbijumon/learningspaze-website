import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import HeroBlobs from "@/components/motion/HeroBlobs";
import Reveal from "@/components/motion/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";

export const metadata: Metadata = {
  title: "Contact — Learningspaze",
  description:
    "Get in touch with Learningspaze to learn more about Smart Text Book or request a demo.",
};

const contactDetails = [
  { icon: Mail, label: "Email", value: "hello@learningspaze.com" },
  { icon: Phone, label: "Phone", value: "+91 00000 00000" },
  { icon: MapPin, label: "Location", value: "Kerala, India" },
];

export default function Contact() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-gradient">
        <HeroBlobs />
        <Reveal className="relative mx-auto max-w-4xl px-6 py-20 text-center text-white">
          <h1 className="text-4xl font-bold md:text-5xl">Get in touch</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            Questions about Smart Text Book, partnership ideas, or just want
            to say hi? We&apos;d love to hear from you.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal y={16}>
            <h2 className="text-2xl font-bold text-foreground">
              Contact details
            </h2>
            <p className="mt-3 text-muted sm:whitespace-nowrap">
              Prefer to reach out directly? Use any of the details below.
            </p>

            <StaggerContainer className="mt-8 space-y-6">
              {contactDetails.map(({ icon: Icon, label, value }) => (
                <StaggerItem
                  key={label}
                  className="flex items-start gap-4"
                  lift={false}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {label}
                    </p>
                    <p className="text-sm text-muted">{value}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Reveal>

          <Reveal delay={0.15} y={16}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
