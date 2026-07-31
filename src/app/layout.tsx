import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Qubit Innovations — Advanced Solutions at the Frontier of IT",
    template: "%s · Qubit Innovations",
  },
  description:
    "We build cutting-edge software systems, mobile apps, and intelligent automation — engineered to solve what others can't. Custom software, Android & Flutter, Spring Boot backends, and AI automation.",
  keywords: [
    "custom software development",
    "mobile app development",
    "Flutter",
    "Android",
    "Spring Boot",
    "AI automation",
    "technical consulting",
    "Qubit Innovations",
  ],
  authors: [{ name: "Qubit Innovations" }],
  icons: {
    icon: [{ url: "/logos/logo-icon.svg", type: "image/svg+xml" }],
    shortcut: "/logos/logo-icon.svg",
    apple: "/logos/logo-icon.svg",
  },
  openGraph: {
    title: "Qubit Innovations — Advanced Solutions at the Frontier of IT",
    description:
      "Cutting-edge software systems, mobile apps, and intelligent automation — engineered to solve what others can't.",
    url: SITE_URL,
    siteName: "Qubit Innovations",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qubit Innovations — Advanced Solutions at the Frontier of IT",
    description:
      "Cutting-edge software systems, mobile apps, and intelligent automation — engineered to solve what others can't.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d1140",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Qubit Innovations",
      url: SITE_URL,
      logo: `${SITE_URL}/logos/logo-icon.svg`,
      description:
        "Custom software, mobile apps (Android/Flutter), Spring Boot backends, AI automation, and technical consulting.",
      email: "contact@qubit-innovations.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tunis",
        addressCountry: "TN",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Qubit Innovations",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
