/**
 * NEWS / BLOG POSTS — editable placeholder content.
 */
import type { NewsPost } from "@/types";
import { placeholderImage } from "@/constants/site";

export const NEWS_CATEGORIES = ["Club News", "Projects", "Events", "Stories", "District"] as const;

export const NEWS_POSTS: NewsPost[] = [
  {
    id: "n1",
    slug: "rise-initiative-launch",
    title: "Wonderland Launches the RISE 2026/2027 Initiative",
    category: "Club News",
    date: "2026-06-20",
    excerpt:
      "Eight service projects, one bold vision. Placeholder excerpt — replace with the launch story.",
    image: placeholderImage(800, 500, "RISE Launch"),
    featured: true,
    readMinutes: 4,
  },
  {
    id: "n2",
    slug: "stroke-campaign-kickoff",
    title: "Stroke Literacy Campaign Kicks Off in Onitsha",
    category: "Projects",
    date: "2026-06-05",
    excerpt: "Placeholder excerpt for the stroke literacy campaign kickoff story.",
    image: placeholderImage(800, 500, "Campaign Kickoff"),
    readMinutes: 3,
  },
  {
    id: "n3",
    slug: "district-9142-recognition",
    title: "Club Receives District 9142 Recognition",
    category: "District",
    date: "2026-05-12",
    excerpt: "Placeholder excerpt for the district recognition announcement.",
    image: placeholderImage(800, 500, "Recognition"),
    readMinutes: 2,
  },
  {
    id: "n4",
    slug: "member-spotlight-june",
    title: "Member Spotlight: Service in a Digital Age",
    category: "Stories",
    date: "2026-04-28",
    excerpt: "Placeholder excerpt for a member spotlight interview.",
    image: placeholderImage(800, 500, "Spotlight"),
    readMinutes: 5,
  },
  {
    id: "n5",
    slug: "bootcamp-graduation",
    title: "120 Graduate from the Digital Skills Bootcamp",
    category: "Projects",
    date: "2026-03-15",
    excerpt: "Placeholder excerpt for the bootcamp graduation story.",
    image: placeholderImage(800, 500, "Graduation"),
    readMinutes: 3,
  },
  {
    id: "n6",
    slug: "world-rotaract-week",
    title: "How We Celebrated World Rotaract Week",
    category: "Events",
    date: "2026-03-10",
    excerpt: "Placeholder excerpt for the World Rotaract Week recap.",
    image: placeholderImage(800, 500, "Rotaract Week"),
    readMinutes: 4,
  },
];
