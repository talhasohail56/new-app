"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { fadeInUp } from "@/lib/animations";

const features = [
  {
    title: "Automated Scheduling",
    description: "Appointments book themselves. Reminders send automatically. Follow-ups trigger on schedule.",
    delay: 0,
  },
  {
    title: "Auto-Response Engine",
    description: "Every customer inquiry gets an instant, intelligent reply. No missed leads — ever.",
    delay: 0.15,
  },
  {
    title: "No Code Required",
    description: "If you can text, you can run your automation.",
    delay: 0.3,
  },
  {
    title: "White-Label Automation",
    description: "Fully branded to your business identity.",
    delay: 0.45,
  },
  {
    title: "Revenue on Autopilot",
    description: "Faster responses convert more leads automatically.",
    delay: 0.6,
  },
  {
    title: "24/7 Uptime",
    description: "Your automation never sleeps, never takes a day off.",
    delay: 0.75,
  },
];

function PulsingDot({ className = "" }: { className?: string }) {
  return (
    <span className={`relative flex h-2.5 w-2.5 ${className}`}>
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-40" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-violet-500" />
    </span>
  );
}

export default function Benefits() {
  return (
    <Section id="benefits">
      {/* Background flow lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 top-1/4 h-px w-1/2 bg-gradient-to-r from-transparent via-violet-500/20 to-transparent"
        />
        <motion.div
          animate={{ x: ["100%", "-100%"] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute right-0 top-2/3 h-px w-1/3 bg-gradient-to-r from-transparent via-violet-500/15 to-transparent"
        />
        <motion.div
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 top-1/2 h-px w-2/5 bg-gradient-to-r from-transparent via-violet-400/10 to-transparent"
        />
      </div>

      <Container className="relative">
        <SectionHeading
          badge="Automation Features"
          title="Built to Run Without You"
          subtitle="Every workflow automated. Every response instant. Every follow-up on schedule."
        />

        {/* Automation pipeline visual */}
        <div className="relative mx-auto max-w-3xl">
          {/* Central vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/30 via-violet-500/10 to-transparent md:left-1/2 md:-translate-x-px" />

          {features.map((feature, i) => {
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex items-start gap-5 pb-10 last:pb-0 md:gap-0 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Node on the line */}
                <div className="absolute left-6 top-1 z-10 -translate-x-1/2 md:left-1/2">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full border border-violet-500/30 bg-[#08080C]">
                    <PulsingDot />
                  </div>
                </div>

                {/* Connector arm (desktop) */}
                <div
                  className={`hidden md:block absolute top-3 h-px w-8 bg-violet-500/20 ${
                    isLeft ? "right-1/2 mr-2.5" : "left-1/2 ml-2.5"
                  }`}
                />

                {/* Content */}
                <div
                  className={`ml-12 md:ml-0 md:w-[calc(50%-2.5rem)] ${
                    isLeft ? "md:pr-0 md:text-right" : "md:pl-0 md:text-left"
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="inline-block rounded-xl border border-white/[0.06] bg-surface/80 px-5 py-4 backdrop-blur-sm transition-colors duration-300 hover:border-violet-500/20"
                  >
                    <h3 className="text-[15px] font-bold text-primary">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-body">{feature.description}</p>
                  </motion.div>
                </div>

                {/* Spacer for the other side (desktop) */}
                <div className="hidden md:block md:w-[calc(50%-2.5rem)]" />
              </motion.div>
            );
          })}

          {/* Bottom node — "Running" indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="relative mt-6 flex justify-start md:justify-center"
          >
            <div className="ml-1 flex items-center gap-2.5 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 md:ml-0">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              <span className="text-xs font-semibold text-violet-300">All systems running</span>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
