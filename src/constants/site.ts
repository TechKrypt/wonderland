/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — edit everything here
 *  Club identity, contact details, social links, navigation and
 *  Google Apps Script endpoints all live in this one file.
 * ─────────────────────────────────────────────────────────────
 */

export const SITE = {
  name: "Rotaract E-Club of Wonderland",
  shortName: "Wonderland",
  tagline: "Service Above Self, Online",
  district: "District 9142", // ← edit district
  charterYear: "2021", // ← edit charter year placeholder
  sponsorClub: "Rotary Club of [Sponsor Club Placeholder]",
  url: "https://rotaractwonderland.org",
  email: "hello@rotaractwonderland.org", // ← edit email
  phone: "+234 800 000 0000", // ← edit phone
  address: "Virtual Club — meetings held online (address placeholder)",
  meeting: {
    day: "Every other Saturday",
    time: "7:00 PM WAT",
    platform: "Zoom (link shared with members)",
  },
} as const;

export const SOCIALS = [
  { name: "Instagram", url: "https://instagram.com/placeholder" },
  { name: "X (Twitter)", url: "https://x.com/placeholder" },
  { name: "Facebook", url: "https://facebook.com/placeholder" },
  { name: "LinkedIn", url: "https://linkedin.com/company/placeholder" },
  { name: "YouTube", url: "https://youtube.com/@placeholder" },
] as const;

export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Membership", path: "/membership" },
  { label: "Training Hub", path: "/training" },
  { label: "News", path: "/news" },
  { label: "Contact", path: "/contact" },
] as const;

/**
 * GOOGLE APPS SCRIPT ENDPOINTS
 * Deploy each Apps Script as a Web App ("Anyone" access) and paste
 * the /exec URLs below. See README.md for the full setup guide,
 * including the ready-to-paste Apps Script code.
 */
export const FORM_ENDPOINTS = {
  membership: "https://script.google.com/macros/s/PASTE_MEMBERSHIP_SCRIPT_ID/exec",
  contact: "https://script.google.com/macros/s/PASTE_CONTACT_SCRIPT_ID/exec",
  newsletter: "https://script.google.com/macros/s/PASTE_NEWSLETTER_SCRIPT_ID/exec",
} as const;

/**
 * PLACEHOLDER MEDIA
 * Swap these helpers for real assets in src/assets when available.
 */
export const placeholderImage = (w: number, h: number, label = "Image") =>
  `https://placehold.co/${w}x${h}/1B2A41/FFFFFF?text=${encodeURIComponent(label)}`;

export const placeholderLogo = (label = "Logo") =>
  `https://placehold.co/240x96/FFFFFF/6B7280?text=${encodeURIComponent(label)}`;

/** Placeholder YouTube embed — replace VIDEO_ID with real IDs */
export const PLACEHOLDER_YOUTUBE = "https://www.youtube.com/embed/VIDEO_ID_PLACEHOLDER";

/** Placeholder hero background video (e.g. an .mp4 in src/assets/videos) */
export const PLACEHOLDER_HERO_VIDEO = "/videos/hero-placeholder.mp4";
