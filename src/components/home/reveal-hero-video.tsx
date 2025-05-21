"use client";

import React from "react";
import { motion } from "motion/react";

type RevealHeroVideoProps = {
  children: React.ReactNode;
  className?: string;
};

export function RevealHeroVideo({ children, className }: RevealHeroVideoProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: "100%" }}
      animate={{ opacity: 1, y: "0%" }}
      transition={{ duration: 2, ease: [0.65, 0.05, 0.36, 1], delay: 0.5 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
