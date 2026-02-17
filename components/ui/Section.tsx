"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/animations";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export default function Section({ children, className = "", id }: SectionProps) {
  return (
    <motion.section
      id={id}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={`relative py-24 md:py-32 ${className}`}
    >
      {children}
    </motion.section>
  );
}
