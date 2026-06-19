"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  LayoutDashboard,
  MessageSquare,
  Server,
  Smartphone,
} from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import ServiceCard from "@/components/ui/ServiceCard";
import { fadeUp, VIEWPORT_ONCE } from "@/lib/motion";

const SERVICES = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Tailor-made systems built for your specific problem, not a template.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native Android (Kotlin/Compose) and cross-platform Flutter apps.",
  },
  {
    icon: Server,
    title: "Backend & API Engineering",
    description:
      "Scalable Spring Boot services, REST APIs, and cloud-ready infrastructure.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    description:
      "Embedding intelligent automation and AI assistants into your product.",
  },
  {
    icon: LayoutDashboard,
    title: "UI/UX & Product Design",
    description: "Interfaces built with precision — from wireframe to pixel-perfect.",
  },
  {
    icon: MessageSquare,
    title: "Technical Consulting",
    description:
      "Architecture reviews, tech stack decisions, and engineering strategy.",
  },
] as const;

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, VIEWPORT_ONCE);
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" className="bg-grid bg-surface relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={fadeUp}
          initial={reduceMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_ONCE}
          className="max-w-2xl"
        >
          <SectionLabel>What We Build</SectionLabel>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl text-balance">
            Everything you need to ship great software
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          variants={grid}
          initial={reduceMotion ? "show" : "hidden"}
          animate={reduceMotion ? "show" : inView ? "show" : "hidden"}
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
