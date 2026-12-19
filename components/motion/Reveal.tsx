"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode, RefObject } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
  viewportRoot?: RefObject<Element | null>;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
  immediate = false,
  viewportRoot
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: "some",
        ...(viewportRoot ? { root: viewportRoot } : {})
      }}
      transition={{ duration: 0.58, delay: Math.min(delay, 0.14), ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
