"use client";

import {
  motion,
  type TargetAndTransition,
  type VariantLabels,
} from "motion/react";
import React from "react";

type RevealWrapperProps = {
  duration?: number;
  delay?: number;
  initialState?: TargetAndTransition | VariantLabels;
  finalState?: TargetAndTransition | VariantLabels;
  animateOnView?: boolean;
  className?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  handleClick?: React.MouseEventHandler;
};

export function RevealWrapper({
  duration = 0.75,
  delay = 0.25,
  initialState = { opacity: 0, y: 12 },
  finalState = { opacity: 1, y: 0 },
  animateOnView = true,
  className,
  children,
  style,
  handleClick,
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
      style={style}
      onClick={handleClick}
    >
      {children}
    </motion.div>
  );
}
