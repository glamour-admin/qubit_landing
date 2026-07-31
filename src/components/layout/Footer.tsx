import Image from "next/image";
import { ExternalLink, Mail, MapPin } from "lucide-react";

const COMPANY_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const SERVICE_LINKS = [
  "Custom Software",
  "Mobile App Development",
  "Backend & API Engineering",
  "AI & Automation",
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Image
              src="/logos/logo-horizontal.svg"
              alt="Qubit Innovations"
              width={186}
              height={48}
              className="h-9 w-auto [filter:brightness(0)_invert(1)]"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">
              Advanced solutions at the frontier of what&apos;s possible — engineered to
              solve what others can&apos;t.
            </p>
          </div>

          {/* Company */}
          <nav aria-label="Company">
            <h2 className="mb-4 font-display text-sm font-medium tracking-wide text-white">
              Company
            </h2>
            <ul className="space-y-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 transition-colors hover:text-cyan-qubit"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="mb-4 font-display text-sm font-medium tracking-wide text-white">
              Services
            </h2>
            <ul className="space-y-3">
              {SERVICE_LINKS.map((label) => (
                <li key={label}>
                  <a
                    href="#services"
                    className="text-sm text-white/55 transition-colors hover:text-cyan-qubit"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div>
            <h2 className="mb-4 font-display text-sm font-medium tracking-wide text-white">
              Connect
            </h2>
            <ul className="space-y-3 text-sm text-white/55">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cyan-qubit" aria-hidden="true" />
                <a
                  href="mailto:contact@qubit-innovations.com"
                  className="transition-colors hover:text-cyan-qubit"
                >
                  contact@qubit-innovations.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-cyan-qubit" aria-hidden="true" />
                <span>Tunis, Tunisia</span>
              </li>
              <li className="flex items-center gap-2.5">
                <ExternalLink className="h-4 w-4 text-cyan-qubit" aria-hidden="true" />
                <a
                  href="#"
                  className="transition-colors hover:text-cyan-qubit"
                  aria-label="Qubit Innovations on LinkedIn"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/30 sm:flex-row">
          <p>© 2025 Qubit Innovations</p>
          <p>Built with precision</p>
        </div>
      </div>
    </footer>
  );
}
