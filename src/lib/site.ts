/**
 * Centralized site-wide constants.
 * Override the public URL per environment with NEXT_PUBLIC_SITE_URL.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://qubit-innovations.com";

export const SITE_NAME = "Qubit Innovations";
export const SITE_TAGLINE = "Advanced solutions at the frontier of what's possible";
export const SITE_DESCRIPTION =
  "We build cutting-edge software systems, mobile apps, and intelligent automation — engineered to solve what others can't. Custom software, Android & Flutter, Spring Boot backends, and AI automation.";
export const CONTACT_EMAIL = "contact@qubit-innovations.com";
export const CONTACT_LOCATION = "Tunis, Tunisia";
