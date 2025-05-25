"use client";

import React from "react";
import { motion } from "motion/react";

type RevealWrapperProps = {
  duration?: number;
  delay?: number;
  className?: string;
  children: React.ReactNode;
};

export function RevealWrapper({
  duration = 1,
  delay = 0,
  className,
  children,
}: RevealWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: duration,
        ease: [0.65, 0.05, 0.36, 1],
        delay: delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
