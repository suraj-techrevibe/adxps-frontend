"use client";

import React from "react";
import { motion } from "motion/react";

type RevealWrapperProps = {
  children: React.ReactNode;
  className?: string;
};

export function RevealWrapper({ children, className }: RevealWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: [0.65, 0.05, 0.36, 1], delay: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
