"use client";

import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";

export default function CTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-cyan-qubit py-24 sm:py-28">
      {/* Faint white sine wave decoration along the bottom */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 96 C 180 32, 360 160, 540 96 S 900 32, 1080 96 1440 96 1440 96"
          stroke="white"
          strokeOpacity="0.25"
          strokeWidth="2"
        />
        <path
          d="M0 128 C 180 64, 360 192, 540 128 S 900 64, 1080 128 1440 128 1440 128"
          stroke="white"
          strokeOpacity="0.15"
          strokeWidth="2"
        />
      </svg>

      <motion.div
        variants={staggerContainer}
        initial={reduceMotion ? "show" : "hidden"}
        whileInView="show"
        viewport={VIEWPORT_ONCE}
        className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8"
      >
        <motion.h2
          variants={fadeUp}
          className="font-display text-3xl font-bold tracking-tight text-navy-deep sm:text-[2.5rem] sm:leading-tight text-balance"
        >
          Ready to build something extraordinary?
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-xl text-lg text-navy-deep/70">
          Tell us what you&apos;re working on. We&apos;ll figure out the best way to build it.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-9">
          <Button as="a" href="#contact" variant="primary" size="lg">
            Let&apos;s Talk
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
