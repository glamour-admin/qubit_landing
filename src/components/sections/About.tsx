"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { fadeUp, slideLeft, slideRight, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";

const ATTRIBUTES = ["Precision", "Boldness", "Reliability", "Innovation"];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Left: text */}
        <motion.div
          variants={staggerContainer}
          initial={reduceMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_ONCE}
        >
          <motion.div variants={slideRight}>
            <SectionLabel>The Qubit Philosophy</SectionLabel>
          </motion.div>
          <motion.h2
            variants={slideRight}
            className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl text-balance"
          >
            We hold two states at once
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-6 text-base leading-relaxed text-navy-deep/70">
            A qubit is the basic unit of quantum computing. Unlike a classical bit locked at
            0 or 1, a qubit exists in both states simultaneously — unlocking solutions
            invisible to traditional approaches.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-navy-deep/70">
            That&apos;s how we build software. We hold deep technical rigor and creative
            problem-solving in superposition, finding answers at the intersection of what&apos;s
            proven and what&apos;s possible.
          </motion.p>

          <motion.ul variants={fadeUp} className="mt-8 grid grid-cols-2 gap-4">
            {ATTRIBUTES.map((attr) => (
              <li key={attr} className="flex items-center gap-2.5">
                <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-qubit" aria-hidden="true" />
                <span className="font-display text-sm font-medium text-ink">{attr}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Right: Bloch sphere visual */}
        <motion.div
          variants={slideLeft}
          initial={reduceMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_ONCE}
          className="flex justify-center"
        >
          <div className={reduceMotion ? "" : "animate-float"}>
            <BlochSphere />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BlochSphere() {
  return (
    <svg
      width="340"
      height="340"
      viewBox="0 0 340 340"
      fill="none"
      role="img"
      aria-label="Illustration of a Bloch sphere with a state vector in superposition"
      className="h-auto w-full max-w-[340px]"
    >
      {/* Outer sphere */}
      <circle cx="170" cy="170" r="120" stroke="#222f8a" strokeOpacity="0.18" strokeWidth="1.5" />
      {/* Equator (dashed cyan) */}
      <ellipse
        cx="170"
        cy="170"
        rx="120"
        ry="40"
        stroke="#00dde2"
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />
      {/* Vertical axis (dashed navy) */}
      <line
        x1="170"
        y1="40"
        x2="170"
        y2="300"
        stroke="#222f8a"
        strokeOpacity="0.4"
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />
      {/* State vector arrow to upper-right */}
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#00dde2" />
        </marker>
      </defs>
      <line
        x1="170"
        y1="170"
        x2="248"
        y2="92"
        stroke="#00dde2"
        strokeWidth="3"
        markerEnd="url(#arrow)"
      />
      {/* Poles */}
      <circle cx="170" cy="50" r="5" fill="#00dde2" />
      <circle cx="170" cy="290" r="5" fill="#222f8a" />
      {/* Center dot */}
      <circle cx="170" cy="170" r="3" fill="#1a1a2e" fillOpacity="0.5" />
      {/* Labels */}
      <text x="182" y="44" fontFamily="monospace" fontSize="15" fill="#1a1a2e" fillOpacity="0.7">
        0
      </text>
      <text x="182" y="300" fontFamily="monospace" fontSize="15" fill="#1a1a2e" fillOpacity="0.7">
        1
      </text>
      <text x="252" y="84" fontFamily="monospace" fontSize="15" fill="#00b3b8">
        |ψ⟩
      </text>
    </svg>
  );
}
