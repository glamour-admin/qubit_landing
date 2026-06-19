"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/motion";

const STEPS = [
  {
    n: "01",
    title: "Discover",
    description: "Understand the problem space, constraints, and success criteria.",
  },
  {
    n: "02",
    title: "Architect",
    description: "Design the right solution: stack, structure, and data model.",
  },
  {
    n: "03",
    title: "Build",
    description: "Implement with precision — clean code, tested, documented.",
  },
  {
    n: "04",
    title: "Ship",
    description: "Deploy, monitor, and iterate based on real usage.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const stepVariant = {
  hidden: { opacity: 0, x: -24 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Process() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="process" className="bg-grid bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={fadeUp}
          initial={reduceMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_ONCE}
          className="max-w-2xl"
        >
          <SectionLabel>How We Work</SectionLabel>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl text-balance">
            From idea to production
          </h2>
        </motion.div>

        <motion.ol
          variants={container}
          initial={reduceMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_ONCE}
          className="relative mt-16 grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6"
        >
          {/* Connector line (desktop) */}
          <div
            className="absolute left-0 right-0 top-3 hidden border-t border-dashed border-navy/20 md:block"
            aria-hidden="true"
          />

          {STEPS.map((step) => (
            <motion.li key={step.n} variants={stepVariant} className="relative md:pr-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="relative z-10 inline-flex h-6 w-6 items-center justify-center rounded-full bg-surface ring-1 ring-navy/15">
                  <span className="h-2 w-2 rounded-full bg-cyan-qubit" aria-hidden="true" />
                </span>
                <span className="font-display text-sm font-medium tracking-widest text-cyan-qubit/90">
                  {step.n}
                </span>
              </div>
              <h3 className="font-display text-lg font-medium text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-deep/60">
                {step.description}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
