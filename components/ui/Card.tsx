"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={hover ? { y: -4 } : {}}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-2xl border border-white/[0.06] bg-surface p-7 transition-all duration-300 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-600/5 ${className}`}
    >
      {children}
    </motion.div>
  );
}
