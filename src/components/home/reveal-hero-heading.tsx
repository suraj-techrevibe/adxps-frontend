"use client";

import React from "react";
import { motion } from "motion/react";

type RevealHeroHeadingProps = {
  children: React.ReactNode;
  className?: string;
};

export function RevealHeroHeading({
  children,
  className,
}: RevealHeroHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: "50%" }}
      animate={{ opacity: 1, y: "0%" }}
      transition={{ duration: 1, ease: [0.65, 0.05, 0.36, 1], delay: 0 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
