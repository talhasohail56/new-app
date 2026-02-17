"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const checklistItems = [
  "Automated customer responses in < 3 seconds",
  "Self-booking appointments & scheduling",
  "Triggered reminders and follow-up sequences",
  "Runs 24/7 — zero human intervention",
];

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/[0.08] blur-[150px]" />
        <div className="absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-violet-500/[0.04] blur-[100px]" />
        <div className="absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-violet-500/[0.04] blur-[100px]" />
      </div>

      {/* Top gradient line */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[600px] -translate-x-1/2 bg-gradient-to-r from-transparent via-violet-500/25 to-transparent" />

      <Container className="relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-center gap-14 md:flex-row md:items-start md:gap-20"
        >
          {/* Left — copy */}
          <div className="flex-1 text-center md:text-left">
            <motion.h2
              variants={fadeInUp}
              className="text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-[1.1] tracking-tight text-primary"
            >
              Ready to Put Your
              <br />
              Business on
              <br />
              <span className="bg-gradient-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent">
                Autopilot?
              </span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mt-5 max-w-md text-lg leading-relaxed text-body"
            >
              Deploy your text-based automation in 24 hours. Start converting leads and booking appointments while you sleep.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-8">
              <Button
                href="mailto:hello@apexvision.io?subject=Early Access Request"
                size="lg"
              >
                Start Automating
              </Button>
            </motion.div>
          </div>

          {/* Right — checklist */}
          <motion.div
            variants={fadeInUp}
            className="w-full max-w-sm rounded-2xl border border-white/[0.08] bg-surface p-7"
          >
            <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted">
              What gets automated
            </p>
            <div className="space-y-4">
              {checklistItems.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-violet-500/15">
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                      <path d="M2 6.5l3 3 5.5-5.5" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-[15px] font-medium text-body">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
