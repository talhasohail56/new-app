"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeInUp } from "@/lib/animations";

const steps = [
  {
    num: "01",
    title: "Configure Your Automation",
    description:
      "Share your services, schedule, and customer workflows. We map your entire operation into an automated system.",
  },
  {
    num: "02",
    title: "We Deploy in 24 Hours",
    description:
      "Your white-labeled automation goes live — fully branded, trained on your business, running on autopilot.",
  },
  {
    num: "03",
    title: "Watch It Run",
    description:
      "Customers get instant responses. Appointments get booked. Follow-ups get sent. All automated through text.",
  },
];

export default function HowItWorks() {
  return (
    <Section id="how-it-works">
      {/* Subtle gradient accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-px w-[600px] -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
      </div>

      <Container className="relative">
        <SectionHeading
          badge="How It Works"
          title="Deploy Your Automation in 3 Steps"
          subtitle="No code. No dashboards. No technical setup. We build and deploy your entire automation pipeline."
        />

        {/* Timeline */}
        <div className="mx-auto max-w-2xl">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              variants={fadeInUp}
              className="relative flex gap-6 pb-12 last:pb-0 md:gap-10"
            >
              {/* Left: number + line */}
              <div className="flex flex-col items-center">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-500/20 bg-surface shadow-lg shadow-violet-600/10">
                  <span className="text-lg font-black text-violet-400">{step.num}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="mt-3 h-full w-px bg-gradient-to-b from-violet-500/30 to-transparent" />
                )}
              </div>

              {/* Right: content */}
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
