"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
} from "framer-motion";

type RevealDirection = "up" | "left" | "right";

interface RevealOnViewProps {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  amount?: number;
}

const hiddenPositions: Record<
  RevealDirection,
  { opacity: number; x?: number; y?: number }
> = {
  up: { opacity: 0, y: 22 },
  left: { opacity: 0, x: -42 },
  right: { opacity: 0, x: 42 },
};

export function RevealOnView({
  children,
  className,
  direction = "up",
  delay = 0,
  amount = 0.22,
}: RevealOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount,
    margin: "0px 0px -160px 0px",
  });
  const controls = useAnimationControls();
  const shouldReduceMotion = useReducedMotion();
  const variants = {
    hidden: hiddenPositions[direction],
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.62,
        delay: shouldReduceMotion ? 0 : delay,
        ease: "easeOut" as const,
      },
    },
  };

  useEffect(() => {
    if (shouldReduceMotion) {
      controls.set("visible");
      return;
    }

    controls.set("hidden");
    if (isInView) {
      void controls.start("visible");
    }
  }, [controls, isInView, shouldReduceMotion]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={controls}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
