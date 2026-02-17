"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const metrics = [
  {
    value: "< 3s",
    label: "Reply Time",
    description: "Customers get instant answers",
  },
  {
    value: "24/7",
    label: "Always On",
    description: "Even while you sleep",
  },
  {
    value: "10k+",
    label: "Texts Handled",
    description: "And growing every day",
  },
  {
    value: "100%",
    label: "Hands-Free",
    description: "You don't do a thing",
  },
];

export default function Metrics() {
  return (
    <section className="relative border-y border-black/[0.06] py-14 md:py-20">
      <Container className="relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-black/[0.06]"
        >
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={fadeInUp}
              className="text-center md:px-8"
            >
              <p className="text-2xl font-black tracking-tight text-primary sm:text-3xl md:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-violet-600">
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
