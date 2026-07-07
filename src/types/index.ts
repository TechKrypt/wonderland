/**
 * ─────────────────────────────────────────────────────────────
 *  DOMAIN TYPES
 *  Single source of truth for every content shape on the site.
 *  When a real backend (Supabase / Node.js) is added later, these
 *  same types become the API response contracts — the UI never
 *  needs to change.
 * ─────────────────────────────────────────────────────────────
 */

import type { LucideIcon } from "lucide-react";

export type ProjectCategory =
  | "Health"
  | "Education"
  | "Environment"
  | "Community"
  | "Professional Development"
  | "International";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  excerpt: string;
  description: string;
  image: string;
  gallery: string[];
  impact: { label: string; value: number; suffix?: string }[];
  partners: string[];
  status: "Ongoing" | "Completed" | "Upcoming";
  year: string;
}

export interface ClubEvent {
  id: string;
  title: string;
  date: string; // ISO date
  time: string;
  location: string;
  description: string;
  registerUrl: string;
  calendarUrl: string;
}

export interface NewsPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string; // ISO date
  excerpt: string;
  /** Full article text — paragraphs separated by blank lines. */
  body?: string;
  image: string;
  featured?: boolean;
  readMinutes: number;
}

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  quote: string;
  photo: string;
}

export interface Statistic {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  icon: LucideIcon;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  photo: string;
  bio: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  url?: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface TrainingResource {
  id: string;
  title: string;
  type: "video" | "download" | "reading";
  description: string;
  /** YouTube embed URL for videos, file URL for downloads/reading */
  url: string;
  category: "Orientation" | "Rotary Basics" | "Leadership" | "Resources";
}

export interface MembershipType {
  name: string;
  description: string;
  fee: string;
  features: string[];
  highlighted?: boolean;
}

/** Standard result shape returned by all form submission services */
export interface SubmissionResult {
  ok: boolean;
  message: string;
}
