/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENT SERVICE — Google Sheets as a no-code CMS
 *
 *  Fetches all site content from a single Apps Script endpoint
 *  (CONTENT_ENDPOINT in src/constants/site.ts) that serves the
 *  content spreadsheet as JSON. Editors update the Sheet; the
 *  site reflects it on the next page load. No rebuilds.
 *
 *  Design notes:
 *  - Every mapper is defensive: bad rows are skipped, never crash.
 *  - Rows are included only when their "Published" box is checked.
 *  - Google Drive share links are converted to direct image URLs.
 *  - Responses are cached in sessionStorage for CACHE_MINUTES so
 *    navigation stays instant and the Apps Script isn't hammered.
 * ─────────────────────────────────────────────────────────────
 */
import type {
  ClubEvent,
  FAQ,
  Leader,
  NewsPost,
  Partner,
  Project,
  Statistic,
  Testimonial,
  TimelineItem,
  TrainingResource,
} from "@/types";
import { CONTENT_ENDPOINT } from "@/constants/site";
import {
  Users,
  FolderKanban,
  Clock,
  MapPin,
  HeartHandshake,
  HeartPulse,
  GraduationCap,
  Globe2,
  Trophy,
  Sparkles,
  Handshake,
  School,
  type LucideIcon,
} from "lucide-react";

const CACHE_KEY = "wonderland-content-v1";
const CACHE_MINUTES = 10;

/** Icons editors can reference by name in the Stats tab. */
const ICON_MAP: Record<string, LucideIcon> = {
  Users,
  FolderKanban,
  Clock,
  MapPin,
  HeartHandshake,
  HeartPulse,
  GraduationCap,
  Globe2,
  Trophy,
  Sparkles,
  Handshake,
  School,
};

type Row = Record<string, unknown>;

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

export interface SiteSettings {
  email?: string;
  phone?: string;
  address?: string;
  meetingDay?: string;
  meetingTime?: string;
  meetingPlatform?: string;
  district?: string;
  charterYear?: string;
  sponsorClub?: string;
}

export interface RemoteContent {
  stats?: Statistic[];
  projects?: Project[];
  events?: ClubEvent[];
  news?: NewsPost[];
  testimonials?: Testimonial[];
  partners?: Partner[];
  leadership?: Leader[];
  timeline?: TimelineItem[];
  gallery?: GalleryImage[];
  training?: TrainingResource[];
  faqs?: { general: FAQ[]; membership: FAQ[]; contact: FAQ[] };
  settings?: SiteSettings;
}

/* ── Cell helpers ──────────────────────────────────────────── */

const str = (v: unknown): string => (v == null ? "" : String(v).trim());
const num = (v: unknown): number => {
  const n = Number(String(v ?? "").replace(/[,\s]/g, ""));
  return Number.isFinite(n) ? n : 0;
};
const bool = (v: unknown): boolean => {
  if (typeof v === "boolean") return v;
  const s = str(v).toLowerCase();
  return s === "true" || s === "yes" || s === "y" || s === "1" || s === "✓";
};
/** Sheets serialises dates as ISO strings — keep just YYYY-MM-DD. */
const isoDate = (v: unknown): string => {
  const s = str(v);
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? s : d.toISOString().slice(0, 10);
};
const slugify = (s: string): string =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/**
 * Convert a Google Drive share link into a direct image URL.
 * Accepts /file/d/<id>/view, open?id=<id>, uc?id=<id> — anything
 * else (normal URLs, /images/... paths) passes through untouched.
 */
export function driveImage(url: string): string {
  const u = str(url);
  if (!u.includes("drive.google.com")) return u;
  const match =
    u.match(/\/file\/d\/([\w-]{10,})/) || u.match(/[?&]id=([\w-]{10,})/);
  return match ? `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1600` : u;
}

const published = (rows: Row[] | undefined): Row[] =>
  (rows ?? []).filter((r) => bool(r["Published"]));

/* ── Row → domain type mappers ─────────────────────────────── */

function mapStats(rows: Row[]): Statistic[] {
  return published(rows).map((r, i) => ({
    id: `stat-${i}`,
    label: str(r["Label"]),
    value: num(r["Value"]),
    suffix: str(r["Suffix"]) || undefined,
    icon: ICON_MAP[str(r["Icon"])] ?? Sparkles,
  })).filter((s) => s.label);
}

function mapProjects(rows: Row[]): Project[] {
  return published(rows).map((r, i) => {
    const title = str(r["Title"]);
    const impact: Project["impact"] = [];
    for (const n of [1, 2, 3]) {
      const label = str(r[`Impact${n}Label`]);
      if (label) {
        impact.push({
          label,
          value: num(r[`Impact${n}Value`]),
          suffix: str(r[`Impact${n}Suffix`]) || undefined,
        });
      }
    }
    return {
      id: `proj-${i}`,
      slug: slugify(title),
      title,
      category: (str(r["Category"]) || "Community") as Project["category"],
      excerpt: str(r["Excerpt"]),
      description: str(r["Description"]),
      image: driveImage(str(r["Image"])),
      gallery: str(r["Gallery"])
        .split(/[\n,]+/)
        .map((g) => driveImage(g.trim()))
        .filter(Boolean),
      impact,
      partners: str(r["Partners"]).split(",").map((p) => p.trim()).filter(Boolean),
      status: (["Ongoing", "Completed", "Upcoming"].includes(str(r["Status"]))
        ? str(r["Status"])
        : "Ongoing") as Project["status"],
      year: str(r["Year"]),
    };
  }).filter((p) => p.title);
}

function mapEvents(rows: Row[]): ClubEvent[] {
  return published(rows).map((r, i) => ({
    id: `event-${i}`,
    title: str(r["Title"]),
    date: isoDate(r["Date"]),
    time: str(r["Time"]),
    location: str(r["Location"]),
    description: str(r["Description"]),
    registerUrl: str(r["RegisterLink"]) || "#",
    calendarUrl: str(r["CalendarLink"]) || "#",
  })).filter((e) => e.title);
}

function mapNews(rows: Row[]): NewsPost[] {
  return published(rows).map((r, i) => {
    const title = str(r["Title"]);
    return {
      id: `news-${i}`,
      slug: slugify(title),
      title,
      category: str(r["Category"]) || "Club News",
      date: isoDate(r["Date"]),
      excerpt: str(r["Excerpt"]),
      body: str(r["Body"]) || undefined,
      image: driveImage(str(r["Image"])),
      featured: bool(r["Featured"]),
      readMinutes: num(r["ReadMinutes"]) || 3,
    };
  }).filter((n) => n.title);
}

function mapTestimonials(rows: Row[]): Testimonial[] {
  return published(rows).map((r, i) => ({
    id: `testimonial-${i}`,
    name: str(r["Name"]),
    position: str(r["Position"]),
    quote: str(r["Quote"]),
    photo: driveImage(str(r["Photo"])),
  })).filter((t) => t.name);
}

function mapPartners(rows: Row[]): Partner[] {
  return published(rows).map((r, i) => ({
    id: `partner-${i}`,
    name: str(r["Name"]),
    logo: driveImage(str(r["Logo"])),
    url: str(r["Website"]) || undefined,
  })).filter((p) => p.name);
}

function mapLeadership(rows: Row[]): Leader[] {
  return published(rows).map((r, i) => ({
    id: `leader-${i}`,
    name: str(r["Name"]),
    role: str(r["Role"]),
    photo: driveImage(str(r["Photo"])),
    bio: str(r["Bio"]),
  })).filter((l) => l.name);
}

function mapTimeline(rows: Row[]): TimelineItem[] {
  return published(rows).map((r) => ({
    year: str(r["Year"]),
    title: str(r["Title"]),
    description: str(r["Description"]),
  })).filter((t) => t.year && t.title);
}

function mapGallery(rows: Row[]): GalleryImage[] {
  return published(rows).map((r, i) => ({
    id: `gallery-${i}`,
    src: driveImage(str(r["Image"])),
    alt: str(r["Caption"]) || `Club gallery photo ${i + 1}`,
  })).filter((g) => g.src);
}

function mapTraining(rows: Row[]): TrainingResource[] {
  const CATS = ["Orientation", "Rotary Basics", "Leadership", "Resources"];
  const TYPES = ["video", "download", "reading"];
  return published(rows).map((r, i) => {
    const type = str(r["Type"]).toLowerCase();
    return {
      id: `training-${i}`,
      title: str(r["Title"]),
      type: (TYPES.includes(type) ? type : "reading") as TrainingResource["type"],
      description: str(r["Description"]),
      url: str(r["Link"]) || "#",
      category: (CATS.includes(str(r["Category"]))
        ? str(r["Category"])
        : "Resources") as TrainingResource["category"],
    };
  }).filter((t) => t.title);
}

function mapFAQs(rows: Row[]): { general: FAQ[]; membership: FAQ[]; contact: FAQ[] } {
  const result = { general: [] as FAQ[], membership: [] as FAQ[], contact: [] as FAQ[] };
  for (const r of published(rows)) {
    const faq = { question: str(r["Question"]), answer: str(r["Answer"]) };
    if (!faq.question) continue;
    const page = str(r["Page"]).toLowerCase();
    if (page.startsWith("member")) result.membership.push(faq);
    else if (page.startsWith("contact")) result.contact.push(faq);
    else result.general.push(faq);
  }
  return result;
}

function mapSettings(rows: Row[]): SiteSettings {
  const kv: Record<string, string> = {};
  for (const r of rows ?? []) {
    const key = str(r["Key"]);
    if (key) kv[key] = str(r["Value"]);
  }
  return {
    email: kv["Email"] || undefined,
    phone: kv["Phone"] || undefined,
    address: kv["Address"] || undefined,
    meetingDay: kv["MeetingDay"] || undefined,
    meetingTime: kv["MeetingTime"] || undefined,
    meetingPlatform: kv["MeetingPlatform"] || undefined,
    district: kv["District"] || undefined,
    charterYear: kv["CharterYear"] || undefined,
    sponsorClub: kv["SponsorClub"] || undefined,
  };
}

/* ── Fetch + cache ──────────────────────────────────────────── */

interface SheetPayload {
  news?: Row[];
  events?: Row[];
  stats?: Row[];
  projects?: Row[];
  leadership?: Row[];
  testimonials?: Row[];
  partners?: Row[];
  faqs?: Row[];
  timeline?: Row[];
  gallery?: Row[];
  training?: Row[];
  settings?: Row[];
}

function parsePayload(payload: SheetPayload): RemoteContent {
  return {
    stats: mapStats(payload.stats ?? []),
    projects: mapProjects(payload.projects ?? []),
    events: mapEvents(payload.events ?? []),
    news: mapNews(payload.news ?? []),
    testimonials: mapTestimonials(payload.testimonials ?? []),
    partners: mapPartners(payload.partners ?? []),
    leadership: mapLeadership(payload.leadership ?? []),
    timeline: mapTimeline(payload.timeline ?? []),
    gallery: mapGallery(payload.gallery ?? []),
    training: mapTraining(payload.training ?? []),
    faqs: mapFAQs(payload.faqs ?? []),
    settings: mapSettings(payload.settings ?? []),
  };
}

export async function fetchContent(): Promise<RemoteContent | null> {
  // Not configured yet → use built-in content silently
  if (CONTENT_ENDPOINT.includes("PASTE_")) return null;

  // Session cache to keep navigation instant
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      const { at, payload } = JSON.parse(cached) as { at: number; payload: SheetPayload };
      if (Date.now() - at < CACHE_MINUTES * 60_000) return parsePayload(payload);
    }
  } catch {
    /* ignore cache errors */
  }

  try {
    const res = await fetch(CONTENT_ENDPOINT);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = (await res.json()) as SheetPayload;
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), payload }));
    } catch {
      /* storage full/unavailable — fine */
    }
    return parsePayload(payload);
  } catch (error) {
    console.warn("[contentService] Falling back to built-in content:", error);
    return null;
  }
}
