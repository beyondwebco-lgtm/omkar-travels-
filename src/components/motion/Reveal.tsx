"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealDirection = "up" | "down" | "left" | "right" | "scale";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  direction?: RevealDirection;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  direction = "up",
}: RevealProps) {
  const initialState =
    direction === "scale"
      ? { opacity: 0, scale: 0.96, y: 8 }
      : direction === "left"
        ? { opacity: 0, x: -24 }
        : direction === "right"
          ? { opacity: 0, x: 24 }
          : direction === "down"
            ? { opacity: 0, y: -y }
            : { opacity: 0, y };

  const targetState =
    direction === "scale"
      ? { opacity: 1, scale: 1, y: 0 }
      : direction === "left" || direction === "right"
        ? { opacity: 1, x: 0 }
        : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initialState}
      whileInView={targetState}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
