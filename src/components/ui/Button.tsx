"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "cyan" | "ghost" | "ghost-dark";
type Size = "md" | "lg";

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  as?: "button" | "a";
  href?: string;
  className?: string;
  children: React.ReactNode;
} & Omit<
    ComponentPropsWithoutRef<"button">,
    // Drag/animation handlers collide with framer-motion's own prop signatures
    | "ref"
    | "onDrag"
    | "onDragStart"
    | "onDragEnd"
    | "onDragEnter"
    | "onDragExit"
    | "onDragLeave"
    | "onDragOver"
    | "onDrop"
    | "onAnimationStart"
    | "onAnimationEnd"
    | "onAnimationIteration"
  > &
  Partial<Pick<ComponentPropsWithoutRef<"a">, "href" | "target" | "rel">>;

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-display font-medium tracking-tight transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-qubit disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  // Navy fill, white text
  primary: "bg-navy text-white hover:bg-navy/90",
  // Cyan fill, navy text
  cyan: "bg-cyan-qubit text-navy-deep hover:bg-cyan-qubit/90",
  // Ghost on light backgrounds
  ghost: "border border-navy/20 text-navy hover:bg-navy/5",
  // Ghost on dark backgrounds
  "ghost-dark": "border border-white/30 text-white hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  as = "button",
  href,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const reduceMotion = useReducedMotion();
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const motionProps = reduceMotion
    ? {}
    : { whileHover: { scale: 1.02 }, whileTap: { scale: 0.98 } };

  if (as === "a") {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...(rest as object)}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button className={classes} {...motionProps} {...rest}>
      {children}
    </motion.button>
  );
}
