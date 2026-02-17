"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import AutomationDashboard from "@/components/ui/AutomationDashboard";
import { fadeInUp, staggerContainer, slideInRight } from "@/lib/animations";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-24 sm:pb-20 sm:pt-28 md:min-h-screen md:pb-24 md:pt-36 lg:pt-40">
      {/* Background glow effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-0 h-[700px] w-[700px] rounded-full bg-violet-600/[0.07] blur-[150px]" />
        <div className="absolute -left-20 bottom-0 h-[500px] w-[600px] rounded-full bg-violet-500/[0.04] blur-[120px]" />
        <div className="absolute left-1/2 top-1/3 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-violet-600/[0.03] blur-[100px]" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_auto] md:gap-16 lg:gap-20">
          {/* Left — Text */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-xl text-center md:text-left"
          >
            <Badge pulse>Now automating businesses across Texas</Badge>

            <motion.h1
              variants={fadeInUp}
              className="mt-7 text-[clamp(2.5rem,5.5vw,4.25rem)] font-black leading-[1.06] tracking-[-0.03em] text-primary"
            >
              Your Business,
              <br />
              <span className="bg-gradient-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent">
                Fully Automated
              </span>
              <br />
              Through Text
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mx-auto mt-6 max-w-md text-[17px] leading-[1.7] text-body md:mx-0"
            >
              Automate customer responses, scheduling, reminders, and follow-ups —
              all running 24/7 through your text message app. Zero manual work.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start"
            >
              <Button href="#pricing" size="lg">
                Start Automating
              </Button>
              <Button href="#how-it-works" variant="secondary" size="lg">
                See How It Works
              </Button>
            </motion.div>

            {/* Trust row */}
            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-wrap items-center justify-center gap-5 border-t border-white/[0.06] pt-7 md:justify-start"
            >
              {["Live in 24 hours", "Runs 24/7 on autopilot", "Cancel anytime"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-500/20">
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                        <path d="M2 5.5l2.5 2.5L9 3" stroke="#A78BFA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-[13px] font-medium text-muted">{item}</span>
                  </div>
                )
              )}
            </motion.div>
          </motion.div>

          {/* Right — Automation Dashboard (desktop) */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="relative hidden justify-end md:flex"
          >
            <AutomationDashboard />
          </motion.div>
        </div>

        {/* Mobile dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 px-2 sm:mt-14 md:hidden"
        >
          <AutomationDashboard />
        </motion.div>
      </Container>
    </section>
  );
}
