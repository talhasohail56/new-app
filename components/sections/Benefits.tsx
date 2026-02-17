"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  {
    title: "Instant Replies",
    description: "Every customer text gets a fast, friendly response — even at 2 AM.",
  },
  {
    title: "Appointments Book Themselves",
    description: "Customers pick a time, it goes on your calendar, done.",
  },
  {
    title: "No Tech Skills Needed",
    description: "If you can send a text, you can use this. It's that simple.",
  },
  {
    title: "Your Brand, Your Name",
    description: "Everything looks and sounds like it's coming from you.",
  },
  {
    title: "Never Miss a Customer",
    description: "Every lead gets followed up with automatically. No one falls through the cracks.",
  },
  {
    title: "Works While You Sleep",
    description: "Your business keeps running, even when you're off the clock.",
  },
];

export default function Benefits() {
  return (
    <Section id="benefits">
      <Container className="relative">
        <SectionHeading
          badge="What You Get"
          title="Everything Runs Itself"
          subtitle="Replies, bookings, reminders, follow-ups — all taken care of. You just focus on your work."
        />

        {/* Clean grid layout */}
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="h-full rounded-2xl border border-black/[0.06] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M3.5 9l4 4 7-7" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-[15px] font-bold text-primary">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body">{feature.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
