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
    description: "Full automation suite at our lowest price — limited availability.",
    features: [
      "Dedicated text-based automation",
      "White-labeled to your brand",
      "Automated scheduling & reminders",
      "Auto follow-up sequences",
      "24-hour deployment",
      "Priority support",
    ],
    active: true,
    cta: "Start Automating",
    badge: "Limited Spots",
  },
  {
    name: "Standard",
    price: "$229",
    period: "/month",
    description: "Advanced automation for scaling operations.",
    features: [
      "Everything in Beta",
      "Multi-workflow automation",
      "Multi-staff routing",
      "Automation analytics",
      "Custom trigger rules",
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
    description: "Enterprise-grade automation for established businesses.",
    features: [
      "Everything in Standard",
      "Unlimited automated conversations",
      "Revenue pipeline tracking",
      "Team workflow management",
      "API integrations",
      "White-glove deployment",
    ],
    active: false,
    cta: "Coming Soon",
    badge: "Coming Soon",
  },
];

export default function Pricing() {
  return (
    <Section id="pricing">
      {/* Glow accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/[0.04] blur-[120px]" />
      </div>

      <Container className="relative">
        <SectionHeading
          badge="Pricing"
          title="Simple, Transparent Pricing"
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
                  ? "z-10 border-violet-500/30 bg-surface p-8 shadow-xl shadow-violet-600/10 md:scale-105 md:p-9"
                  : "border-white/[0.06] bg-surface/50 p-7 opacity-60"
              }`}
            >
              {/* Active glow ring */}
              {plan.active && (
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-violet-500/30 via-violet-500/5 to-transparent" />
              )}

              <div className="relative">
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                    plan.active
                      ? "bg-violet-600 text-white"
                      : "bg-white/[0.06] text-muted"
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
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`mt-0.5 shrink-0 ${plan.active ? "text-violet-400" : "text-muted"}`}>
                        <path d="M13.3 4L6 11.3 2.7 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Button
                    href={plan.active ? "mailto:hello@apexvision.io?subject=Beta Access Request" : undefined}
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
