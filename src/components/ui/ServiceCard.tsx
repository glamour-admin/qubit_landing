"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { fadeUp } from "@/lib/motion";

type ServiceCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={fadeUp}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group h-full rounded-xl border border-l-[3px] border-navy/[0.08] border-l-cyan-qubit bg-white p-6 shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-navy/20 hover:border-l-cyan-qubit hover:shadow-navy-lg"
    >
      <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy/10 text-navy transition-colors duration-300 group-hover:bg-navy/15">
        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <h3 className="mb-2 font-display text-base font-medium text-ink">{title}</h3>
      <p className="text-sm leading-relaxed text-navy-deep/60">{description}</p>
    </motion.div>
  );
}
