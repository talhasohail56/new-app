"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { fadeInUp } from "@/lib/animations";

const plans = [
  {
    name: "Beta",
    price: "$129",
    period: "/month",
    description: "Everything you need to get started — at our lowest price while spots last.",
    features: [
      "Text replies handled for you",
      "Branded to your business",
      "Appointment booking & reminders",
      "Automatic follow-ups",
      "Ready in 24 hours",
      "Priority support",
    ],
    active: true,
    cta: "Get Started",
    badge: "Limited Spots",
  },
  {
    name: "Standard",
    price: "$229",
    period: "/month",
    description: "For businesses ready to do more.",
    features: [
      "Everything in Beta",
      "Multiple text workflows",
      "Route to different staff",
      "Performance reports",
      "Custom rules",
      "Dedicated account manager",
    ],
    active: false,
    cta: "Coming Soon",
    badge: "Coming Soon",
  },
  {
    name: "Executive",
    price: "$329",
    period: "/month",
    description: "For established businesses that want the full package.",
    features: [
      "Everything in Standard",
      "Unlimited conversations",
      "Revenue tracking",
      "Team management",
      "App integrations",
      "White-glove setup",
    ],
    active: false,
    cta: "Coming Soon",
    badge: "Coming Soon",
  },
];

export default function Pricing() {
  return (
    <Section id="pricing">
      {/* Soft glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-50/80 blur-[100px]" />
      </div>

      <Container className="relative">
        <SectionHeading
          badge="Pricing"
          title="Simple, Honest Pricing"
          subtitle="No contracts. No hidden fees. Cancel anytime."
        />

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3 md:items-center">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeInUp}
              whileHover={plan.active ? { y: -8 } : {}}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-2xl border transition-all duration-300 ${
                plan.active
                  ? "z-10 border-violet-300 bg-white p-8 shadow-xl shadow-violet-600/10 md:scale-105 md:p-9"
                  : "border-black/[0.06] bg-surface p-7 opacity-60"
              }`}
            >
              {/* Active glow ring */}
              {plan.active && (
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-violet-300/40 via-violet-200/10 to-transparent" />
              )}

              <div className="relative">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                    plan.active
                      ? "bg-violet-600 text-white"
                      : "bg-surface text-muted"
                  }`}
                >
                  {plan.badge}
                </span>

                <h3 className="mt-4 text-xl font-bold text-primary">{plan.name}</h3>

                <div className="mt-2 flex items-baseline gap-1">
                  <span className={`font-black text-primary ${plan.active ? "text-5xl" : "text-4xl"}`}>
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted">{plan.period}</span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-body">
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-body">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`mt-0.5 shrink-0 ${plan.active ? "text-violet-600" : "text-muted"}`}>
                        <path d="M13.3 4L6 11.3 2.7 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Button
                    href={plan.active ? "mailto:hello@apexvision.io?subject=I want to get started" : undefined}
                    variant={plan.active ? "primary" : "secondary"}
                    disabled={!plan.active}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </div>

                {plan.active && (
                  <p className="mt-3 text-center text-xs text-muted">
                    No contract. Cancel anytime.
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
