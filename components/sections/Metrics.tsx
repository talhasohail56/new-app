"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const metrics = [
  {
    value: "< 3s",
    label: "Avg. Response Time",
    description: "Instant automated replies",
  },
  {
    value: "24/7",
    label: "Always Running",
    description: "No downtime, no days off",
  },
  {
    value: "10k+",
    label: "Messages Automated",
    description: "And counting every day",
  },
  {
    value: "100%",
    label: "Hands-Free",
    description: "Set it and forget it",
  },
];

export default function Metrics() {
  return (
    <section className="relative border-y border-white/[0.06] py-16 md:py-20">
      {/* Subtle glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[300px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/[0.03] blur-[100px]" />
      </div>

      <Container className="relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/[0.06]"
        >
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={fadeInUp}
              className="text-center md:px-8"
            >
              <p className="text-3xl font-black tracking-tight text-primary md:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-violet-400">
                {metric.label}
              </p>
              <p className="mt-1 text-xs text-muted">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
