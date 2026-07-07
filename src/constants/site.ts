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
  charterYear: "2024", // ← edit charter year placeholder
  sponsorClub: "Rotary Club of Enugu GRA & /n Rotary Club of Enugu City Layout ",
  url: "https://rotaractwonderland.org",
  email: "hello@rotaractwonderland.org", // ← edit email
  phone: "+234 816 201 5339", // ← edit phone
  address: "Virtual Club — meetings held online",
  meeting: {
    day: "Ist & 3rd Sundays of the Month",
    time: "8:00 PM WAT",
    platform: "Zoom (link shared with members)",
  },
} as const;

export const SOCIALS = [
  { name: "Instagram", url: "https://instagram.com/placeholder" },
  { name: "X (Twitter)", url: "https://x.com/placeholder" },
  { name: "Facebook", url: "https://web.facebook.com/profile.php?id=61563293901176" },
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
/**
 * GOOGLE SHEETS CONTENT (CMS) ENDPOINT
 * A single Apps Script Web App that serves the content spreadsheet
 * as JSON. See GOOGLE_SHEETS_CMS.md for the full setup guide.
 * Until configured, the site uses the built-in content in src/data.
 */
export const CONTENT_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbyUvzieSCX9nnY41V5B6xNkkMr8tr39L8a1dfM5NFnlf3vsmPK27B8-f9YvViEJeJRhhQ/exec";

export const FORM_ENDPOINTS = {
  membership: "https://script.google.com/macros/s/AKfycbx9xGPsWZupjvOsLoAnGpAbwxksRSDbaFQphJvnwBEgEBIwsMxuam2TEleJF2KuKzDS/exec",
  contact: "https://script.google.com/macros/s/AKfycbzbrqNR8n9jawWnFgR9OB6lWB1iWAkkEvmPLxWAFCpc2w0WD14TGJaIe6ZxSQYlt-UM/exec",
  newsletter: "https://script.google.com/macros/s/AKfycby4Ih7W3KY--QzAxVMTt4vYiMwIFnRaclcyIuz-rvw-qerBfxZ7_TLGtoiK0u71XWMVaA/exec",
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
export const PLACEHOLDER_YOUTUBE = "https://youtu.be/uxt-rI-lva4?list=PLGukUvNU_i3LUiMqInJ4myymzz7oXAXK1";

/** Placeholder hero background video (e.g. an .mp4 in src/assets/videos) */
export const PLACEHOLDER_HERO_VIDEO = "/videos/hero-placeholder.mp4";
