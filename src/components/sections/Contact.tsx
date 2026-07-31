"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Clock, Mail, MapPin } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const EMPTY_FORM: FormState = { name: "", email: "", company: "", message: "" };
const VALUE_PILLS = ["Fast", "Precise", "Reliable"];

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [website, setWebsite] = useState(""); // honeypot
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (field: keyof FormState) => (value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async () => {
    if (submitting) return;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email, and a message.");
      return;
    }
    if (!isValidEmail(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website }),
      });
      const data: { success?: boolean; error?: string } = await res
        .json()
        .catch(() => ({}));
      if (!res.ok || !data.success) {
        setError(data.error ?? "Could not send your message. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        {/* Left: form */}
        <motion.div
          variants={staggerContainer}
          initial={reduceMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_ONCE}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>Get in Touch</SectionLabel>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl text-balance">
              Let&apos;s start a conversation
            </h2>
          </motion.div>

          <div className="relative mt-8 min-h-[420px]">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-start gap-4 rounded-xl border border-cyan-qubit/30 bg-cyan-qubit/5 p-8"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 className="h-10 w-10 text-cyan-qubit" aria-hidden="true" />
                  <h3 className="font-display text-xl font-medium text-ink">
                    Message sent — thank you, {form.name.split(" ")[0]}!
                  </h3>
                  <p className="text-sm leading-relaxed text-navy-deep/60">
                    We&apos;ve received your message and will get back to you within 24 hours.
                  </p>
                  <Button
                    variant="ghost"
                    size="md"
                    onClick={() => {
                      setForm(EMPTY_FORM);
                      setWebsite("");
                      setError(null);
                      setSubmitted(false);
                    }}
                  >
                    Send another message
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-5"
                >
                  <Field
                    id="name"
                    label="Name"
                    type="text"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Jane Doe"
                    autoComplete="name"
                  />
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="jane@company.com"
                    autoComplete="email"
                  />
                  <Field
                    id="company"
                    label="Company"
                    type="text"
                    value={form.company}
                    onChange={update("company")}
                    placeholder="Acme Inc. (optional)"
                    autoComplete="organization"
                  />
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block font-display text-sm font-medium text-ink"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => update("message")(e.target.value)}
                      placeholder="Tell us about your project…"
                      className="w-full resize-y rounded-md border border-navy/15 bg-surface px-4 py-3 text-sm text-ink placeholder:text-navy-deep/35 transition-colors focus:border-cyan-qubit focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-qubit"
                    />
                  </div>

                  {/* Honeypot — hidden from real users, catches bots */}
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label htmlFor="website">Leave this field empty</label>
                    <input
                      id="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-600" role="alert">
                      {error}
                    </p>
                  )}

                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleSubmit}
                    disabled={submitting}
                    aria-busy={submitting}
                    className="w-full sm:w-auto"
                  >
                    {submitting ? "Sending…" : "Send Message"}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right: contact info */}
        <motion.div
          variants={fadeUp}
          initial={reduceMotion ? "show" : "hidden"}
          whileInView="show"
          viewport={VIEWPORT_ONCE}
          className="lg:pl-6"
        >
          <div className="rounded-2xl border border-navy/[0.08] bg-surface p-8 shadow-navy-sm">
            <Image
              src="/logos/logo-icon.svg"
              alt="Qubit Innovations"
              width={48}
              height={48}
              className="h-12 w-12"
            />
            <h3 className="mt-5 font-display text-xl font-medium text-ink">
              Qubit Innovations
            </h3>

            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex items-center gap-3 text-navy-deep/70">
                <MapPin className="h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                Tunis, Tunisia
              </li>
              <li className="flex items-center gap-3 text-navy-deep/70">
                <Mail className="h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                <a
                  href="mailto:contact@qubit-innovations.com"
                  className="transition-colors hover:text-navy"
                >
                  contact@qubit-innovations.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-navy-deep/70">
                <Clock className="h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
                We respond within 24 hours
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {VALUE_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full bg-cyan-qubit px-4 py-1.5 font-display text-xs font-medium text-navy-deep"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

type FieldProps = {
  id: string;
  label: string;
  type: "text" | "email";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
};

function Field({ id, label, type, value, onChange, placeholder, autoComplete }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-display text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-navy/15 bg-surface px-4 py-3 text-sm text-ink placeholder:text-navy-deep/35 transition-colors focus:border-cyan-qubit focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-qubit"
      />
    </div>
  );
}
