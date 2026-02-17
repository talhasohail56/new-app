"use client";

import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { fadeInUp } from "@/lib/animations";

const trustItems = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: "Encrypted Automation",
    description: "Bank-level encryption protects every automated interaction.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
    title: "Your Data, Your Control",
    description: "We never share or sell your business data. Full ownership.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Real Human Support",
    description: "Responsive team, available by email.",
  },
];

export default function Trust() {
  return (
    <Section id="trust" className="py-16 md:py-20">
      <Container>
        <motion.div
          variants={fadeInUp}
          className="rounded-2xl border border-white/[0.06] bg-surface px-6 py-10 md:px-12 md:py-12"
        >
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-400">
              Trust & Security
            </span>
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-primary md:text-3xl">
              Secure Automation Infrastructure
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/[0.06]">
            {trustItems.map((item) => (
              <div key={item.title} className="flex flex-col items-center px-6 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10">
                  {item.icon}
                </div>
                <h3 className="text-[15px] font-bold text-primary">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
