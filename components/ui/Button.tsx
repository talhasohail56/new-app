"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
  disabled = false,
}: ButtonProps) {
  const base =
    "relative inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 cursor-pointer select-none";

  const variants = {
    primary:
      "bg-violet-600 text-white shadow-lg shadow-violet-600/20 hover:shadow-xl hover:shadow-violet-600/30 hover:bg-violet-500",
    secondary:
      "bg-violet-50 text-violet-700 border border-violet-200 hover:bg-violet-100 hover:border-violet-300",
    ghost: "bg-transparent text-body hover:text-primary",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-[15px]",
    lg: "px-8 py-4 text-base sm:px-9",
  };

  const disabledClass = disabled
    ? "opacity-40 cursor-not-allowed pointer-events-none"
    : "";

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${disabledClass} ${className}`;

  const MotionComponent = href ? motion.a : motion.button;

  return (
    <MotionComponent
      href={href}
      className={classes}
      whileHover={disabled ? {} : { scale: 1.04 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
    </MotionComponent>
  );
}
