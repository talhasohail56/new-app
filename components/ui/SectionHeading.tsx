"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  center = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-16 md:mb-20 ${center ? "text-center" : ""}`}>
      {badge && (
        <motion.span
          variants={fadeInUp}
          className="mb-4 inline-block rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-400"
        >
          {badge}
        </motion.span>
      )}
      <motion.h2
        variants={fadeInUp}
        className="text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold leading-[1.15] tracking-tight text-primary"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeInUp}
          className={`mt-5 text-lg leading-relaxed text-body ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
