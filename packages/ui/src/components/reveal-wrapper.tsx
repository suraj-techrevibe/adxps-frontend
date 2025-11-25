"use client";

import React from "react";
import {
  motion,
  type TargetAndTransition,
  type VariantLabels,
} from "motion/react";

type RevealWrapperProps = {
  duration?: number;
  delay?: number;
  initialState?: TargetAndTransition | VariantLabels;
  finalState?: TargetAndTransition | VariantLabels;
  animateOnView?: boolean;
  className?: string;
  children: React.ReactNode;
};

export function RevealWrapper({
  duration = 0.75,
  delay = 0.25,
  initialState = { opacity: 0, y: 12 },
  finalState = { opacity: 1, y: 0 },
  animateOnView = true,
  className,
  children,
}: RevealWrapperProps) {
  return (
    <motion.div
      initial={initialState}
      animate={animateOnView ? false : finalState}
      whileInView={animateOnView ? finalState : undefined}
      viewport={animateOnView ? { once: true } : undefined}
      transition={{
        duration,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
