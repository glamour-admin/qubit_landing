"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import OrbitalDecoration from "@/components/ui/OrbitalDecoration";
import { fadeUp, staggerContainer } from "@/lib/motion";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-deep"
    >
      {/* Layer 1: subtle cyan grid */}
      <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />

      {/* Layer 2: orbital decoration, bottom-right quadrant */}
      <OrbitalDecoration
        className="pointer-events-none absolute -bottom-40 -right-40 h-[820px] w-[820px] md:-bottom-32 md:-right-24"
      />

      {/* Layer 3: radial vignette */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 70% 50%, rgba(0,221,226,0.06) 0%, transparent 65%)",
        }}
      />

      {/* Content */}
      <motion.div
        variants={staggerContainer}
        initial={reduceMotion ? "show" : "hidden"}
        animate="show"
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-24 pb-32 text-center sm:px-8"
      >
        <motion.div variants={fadeUp}>
          <SectionLabel tone="onDark">Qubit Innovations</SectionLabel>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="mt-6 font-display text-[2.65rem] font-bold leading-[1.05] tracking-tight text-white text-balance sm:text-6xl lg:text-[4.25rem]"
        >
          Advanced Solutions at the{" "}
          <span className="text-cyan-qubit">Frontier</span> of IT
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70"
        >
          We build cutting-edge software systems, mobile apps, and intelligent
          automation — engineered to solve what others can&apos;t.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button as="a" href="#contact" variant="cyan" size="md" className="w-full sm:w-auto">
            Start a Project
          </Button>
          <Button
            as="a"
            href="#services"
            variant="ghost-dark"
            size="md"
            className="w-full sm:w-auto"
          >
            See Our Work
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <a
        href="#services"
        aria-label="Scroll to services"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/40 transition-colors hover:text-cyan-qubit"
      >
        <ChevronDown className="h-6 w-6 animate-float-down" aria-hidden="true" />
      </a>
    </section>
  );
}
