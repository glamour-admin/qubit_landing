"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { VIEWPORT_ONCE } from "@/lib/motion";

type Stat = {
  value: number | null; // null = static symbol (e.g. ∞)
  display: string; // what to show when static, or suffix template
  suffix?: string;
  label: string;
};

const STATS: Stat[] = [
  { value: 5, display: "5+", suffix: "+", label: "Years of Engineering" },
  {
    value: 3,
    display: "3+",
    suffix: "+",
    label: "Platforms Mastered (Android · Flutter · Spring Boot)",
  },
  { value: null, display: "∞", label: "Problems Worth Solving" },
];

const COUNT_DURATION_MS = 1400;

function Counter({ stat, start }: { stat: Stat; start: boolean }) {
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (stat.value === null) return;
    // Reduced motion (and the not-yet-started state) render the final/zero value
    // directly, so no effect-driven state update is needed here.
    if (!start || reduceMotion) return;

    let raf = 0;
    const startTime = performance.now();
    const target = stat.value;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / COUNT_DURATION_MS, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCurrent(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, stat.value, reduceMotion]);

  if (stat.value === null) {
    return <>{stat.display}</>;
  }

  if (reduceMotion) {
    return (
      <>
        {stat.value}
        {stat.suffix}
      </>
    );
  }

  return (
    <>
      {current}
      {stat.suffix}
    </>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, VIEWPORT_ONCE);
  const reduceMotion = useReducedMotion();

  return (
    <section className="noise-overlay relative overflow-hidden bg-navy-deep py-20 sm:py-24">
      <div className="bg-grid-dark absolute inset-0 opacity-60" aria-hidden="true" />
      <motion.div
        ref={ref}
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={inView ? { opacity: 1 } : undefined}
        transition={{ duration: 0.6 }}
        className="relative z-10 mx-auto grid max-w-5xl grid-cols-1 divide-y divide-white/10 px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0"
      >
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center px-6 py-8 text-center">
            <span className="font-display text-5xl font-bold text-cyan-qubit sm:text-6xl">
              <Counter stat={stat} start={inView} />
            </span>
            <span className="mt-3 max-w-[14rem] text-sm leading-relaxed text-white/60">
              {stat.label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
