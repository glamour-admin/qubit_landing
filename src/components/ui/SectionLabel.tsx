type SectionLabelProps = {
  children: React.ReactNode;
  /** Use light variant on dark backgrounds */
  tone?: "default" | "onDark";
  className?: string;
};

/**
 * Small eyebrow label shown above section titles.
 * Cyan accent dash + uppercase tracked text.
 */
export default function SectionLabel({
  children,
  tone = "default",
  className = "",
}: SectionLabelProps) {
  const textColor = tone === "onDark" ? "text-cyan-qubit" : "text-navy";
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-display text-xs font-medium uppercase tracking-[0.22em] ${textColor} ${className}`}
    >
      <span className="h-px w-6 bg-cyan-qubit" aria-hidden="true" />
      {children}
    </span>
  );
}
