"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeInUp } from "@/lib/animations";

const steps = [
  {
    num: "01",
    title: "Tell Us About Your Business",
    description:
      "Share your services, hours, and how you want customers handled. That's it — we take it from there.",
  },
  {
    num: "02",
    title: "We Set Everything Up",
    description:
      "Within 24 hours, your personalized text system is live — branded to your business and ready to go.",
  },
  {
    num: "03",
    title: "Sit Back and Relax",
    description:
      "Customers get instant replies. Appointments get booked. Reminders go out. All without you lifting a finger.",
  },
];

export default function HowItWorks() {
  return (
    <Section id="how-it-works">
      <Container className="relative">
        <SectionHeading
          badge="How It Works"
          title="Up and Running in 3 Simple Steps"
          subtitle="No tech skills needed. No complicated setup. We do the heavy lifting so you can focus on your business."
        />

        <div className="mx-auto max-w-2xl">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              variants={fadeInUp}
              className="relative flex gap-6 pb-12 last:pb-0 md:gap-10"
            >
              <div className="flex flex-col items-center">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-200 bg-violet-50 shadow-sm">
                  <span className="text-lg font-black text-violet-600">{step.num}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="mt-3 h-full w-px bg-gradient-to-b from-violet-200 to-transparent" />
                )}
              </div>

              <div className="pt-2.5 pb-2">
                <h3 className="text-xl font-bold tracking-tight text-primary">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
