/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENT CONTEXT
 *  Makes site content available to every page/section via the
 *  useContent() hook. Renders instantly with the built-in
 *  content from src/data, then swaps in the Google Sheet
 *  content once it arrives. If the Sheet is unreachable or a
 *  tab is empty, the built-in content stays — the site can
 *  never go blank.
 * ─────────────────────────────────────────────────────────────
 */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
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
import {
  fetchContent,
  type GalleryImage,
  type RemoteContent,
  type SiteSettings,
} from "@/services/contentService";
import { SITE } from "@/constants/site";
import { IMPACT_STATS } from "@/data/stats";
import { PROJECTS } from "@/data/projects";
import { EVENTS } from "@/data/events";
import { NEWS_POSTS } from "@/data/news";
import { TESTIMONIALS } from "@/data/testimonials";
import { PARTNERS } from "@/data/partners";
import { LEADERSHIP } from "@/data/leadership";
import { TIMELINE } from "@/data/timeline";
import { GALLERY_IMAGES } from "@/data/gallery";
import { TRAINING_RESOURCES } from "@/data/training";
import { GENERAL_FAQS, MEMBERSHIP_FAQS, CONTACT_FAQS } from "@/data/faqs";

export interface SiteInfo {
  email: string;
  phone: string;
  address: string;
  district: string;
  charterYear: string;
  sponsorClub: string;
  meeting: { day: string; time: string; platform: string };
}

interface ContentValue {
  stats: Statistic[];
  projects: Project[];
  events: ClubEvent[];
  news: NewsPost[];
  testimonials: Testimonial[];
  partners: Partner[];
  leadership: Leader[];
  timeline: TimelineItem[];
  gallery: GalleryImage[];
  training: TrainingResource[];
  faqs: { general: FAQ[]; membership: FAQ[]; contact: FAQ[] };
  site: SiteInfo;
  /** true once the remote fetch has settled (success or fallback) */
  ready: boolean;
}

/** Use remote list only if it actually has rows; otherwise keep fallback. */
const pick = <T,>(remote: T[] | undefined, fallback: T[]): T[] =>
  remote && remote.length > 0 ? remote : fallback;

function buildSite(s: SiteSettings | undefined): SiteInfo {
  return {
    email: s?.email || SITE.email,
    phone: s?.phone || SITE.phone,
    address: s?.address || SITE.address,
    district: s?.district || SITE.district,
    charterYear: s?.charterYear || SITE.charterYear,
    sponsorClub: s?.sponsorClub || SITE.sponsorClub,
    meeting: {
      day: s?.meetingDay || SITE.meeting.day,
      time: s?.meetingTime || SITE.meeting.time,
      platform: s?.meetingPlatform || SITE.meeting.platform,
    },
  };
}

const DEFAULT_VALUE: ContentValue = {
  stats: IMPACT_STATS,
  projects: PROJECTS,
  events: EVENTS,
  news: NEWS_POSTS,
  testimonials: TESTIMONIALS,
  partners: PARTNERS,
  leadership: LEADERSHIP,
  timeline: TIMELINE,
  gallery: GALLERY_IMAGES,
  training: TRAINING_RESOURCES,
  faqs: { general: GENERAL_FAQS, membership: MEMBERSHIP_FAQS, contact: CONTACT_FAQS },
  site: buildSite(undefined),
  ready: false,
};

const ContentContext = createContext<ContentValue>(DEFAULT_VALUE);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [remote, setRemote] = useState<RemoteContent | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchContent().then((content) => {
      if (cancelled) return;
      setRemote(content);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<ContentValue>(
    () => ({
      stats: pick(remote?.stats, IMPACT_STATS),
      projects: pick(remote?.projects, PROJECTS),
      events: pick(remote?.events, EVENTS),
      news: pick(remote?.news, NEWS_POSTS),
      testimonials: pick(remote?.testimonials, TESTIMONIALS),
      partners: pick(remote?.partners, PARTNERS),
      leadership: pick(remote?.leadership, LEADERSHIP),
      timeline: pick(remote?.timeline, TIMELINE),
      gallery: pick(remote?.gallery, GALLERY_IMAGES),
      training: pick(remote?.training, TRAINING_RESOURCES),
      faqs: {
        general: pick(remote?.faqs?.general, GENERAL_FAQS),
        membership: pick(remote?.faqs?.membership, MEMBERSHIP_FAQS),
        contact: pick(remote?.faqs?.contact, CONTACT_FAQS),
      },
      site: buildSite(remote?.settings),
      ready,
    }),
    [remote, ready],
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

/** Access all site content (Sheet-driven with built-in fallback). */
// eslint-disable-next-line react-refresh/only-export-components
export function useContent(): ContentValue {
  return useContext(ContentContext);
}
