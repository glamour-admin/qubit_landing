type OrbitalDecorationProps = {
  className?: string;
};

/**
 * Low-opacity concentric orbital rings used as a quantum motif background element.
 * Decorative only — hidden from assistive tech.
 */
export default function OrbitalDecoration({ className = "" }: OrbitalDecorationProps) {
  return (
    <svg
      className={`animate-spin-slow ${className}`}
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g
        stroke="#00dde2"
        strokeWidth="1"
        transform="rotate(-24 300 300)"
        fill="none"
      >
        <ellipse cx="300" cy="300" rx="280" ry="120" opacity="0.08" />
        <ellipse cx="300" cy="300" rx="220" ry="200" opacity="0.06" />
        <ellipse cx="300" cy="300" rx="150" ry="270" opacity="0.05" />
      </g>
      {/* Orbiting particle dots */}
      <circle cx="580" cy="300" r="3" fill="#00dde2" opacity="0.4" />
      <circle cx="20" cy="300" r="2.5" fill="#00dde2" opacity="0.3" />
      <circle cx="300" cy="30" r="2" fill="#00dde2" opacity="0.25" />
    </svg>
  );
}
