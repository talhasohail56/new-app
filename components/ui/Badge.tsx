"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface BadgeProps {
  children: ReactNode;
  pulse?: boolean;
  className?: string;
}

export default function Badge({ children, pulse = false, className = "" }: BadgeProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className={`inline-flex items-center gap-2.5 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-400 ${className}`}
    >
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
        </span>
      )}
      {children}
    </motion.div>
  );
}
