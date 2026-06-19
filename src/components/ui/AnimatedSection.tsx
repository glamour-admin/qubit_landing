"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/motion";

const TAGS = {
  div: motion.div,
  section: motion.section,
  ul: motion.ul,
  li: motion.li,
} as const;

type AnimatedSectionProps = {
  children: React.ReactNode;
  variant?: Variants;
  className?: string;
  as?: keyof typeof TAGS;
};

/**
 * Standard scroll-reveal wrapper.
 * Triggers once when 20% of the element enters the viewport.
 * Respects prefers-reduced-motion by rendering in the resolved state.
 */
export default function AnimatedSection({
  children,
  variant = fadeUp,
  className,
  as = "div",
}: AnimatedSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, VIEWPORT_ONCE);
  const reduceMotion = useReducedMotion();
  // Cast the looked-up tag to a single concrete motion component type so JSX
  // resolves a stable props signature instead of a complex union.
  const MotionTag = TAGS[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref as never}
      className={className}
      variants={variant}
      initial={reduceMotion ? "show" : "hidden"}
      animate={reduceMotion ? "show" : inView ? "show" : "hidden"}
    >
      {children}
    </MotionTag>
  );
}
