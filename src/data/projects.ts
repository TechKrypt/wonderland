/**
 * PROJECTS — editable placeholder content.
 * Replace images, copy and impact numbers with real project data.
 */
import type { Project, ProjectCategory } from "@/types";
import { placeholderImage } from "@/constants/site";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Health",
  "Education",
  "Environment",
  "Community",
  "Professional Development",
  "International",
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    slug: "stroke-literacy-campaign",
    title: "Project 2000 — Stroke Literacy Campaign",
    category: "Health",
    excerpt:
      "Teaching 2,000 residents to recognise stroke early using the F.A.S.T. method, in partnership with health professionals.",
    description:
      "A community health-education campaign that trains market associations, churches and schools to recognise the early signs of stroke and act fast. Placeholder description — replace with the full project story, objectives and outcomes.",
    image: placeholderImage(800, 520, "Stroke Literacy"),
    gallery: [
      placeholderImage(640, 420, "Gallery 1"),
      placeholderImage(640, 420, "Gallery 2"),
      placeholderImage(640, 420, "Gallery 3"),
    ],
    impact: [
      { label: "People reached", value: 2000, suffix: "+" },
      { label: "Sessions held", value: 14 },
    ],
    partners: ["Stroke Action Nigeria"],
    status: "Ongoing",
    year: "2026",
  },
  {
    id: "p2",
    slug: "digital-skills-bootcamp",
    title: "Digital Skills Bootcamp",
    category: "Professional Development",
    excerpt:
      "A free virtual bootcamp equipping young people with practical digital skills for remote work and entrepreneurship.",
    description:
      "Placeholder description — outline the curriculum, facilitators, cohort size and graduate outcomes here.",
    image: placeholderImage(800, 520, "Digital Skills"),
    gallery: [placeholderImage(640, 420, "Gallery 1"), placeholderImage(640, 420, "Gallery 2")],
    impact: [
      { label: "Graduates", value: 120 },
      { label: "Weeks of training", value: 6 },
    ],
    partners: ["Partner Placeholder"],
    status: "Completed",
    year: "2025",
  },
  {
    id: "p3",
    slug: "clean-water-outreach",
    title: "Clean Water Outreach",
    category: "Community",
    excerpt:
      "Providing safe drinking water points and hygiene education to underserved communities.",
    description:
      "Placeholder description — describe locations, boreholes/points installed and maintenance plans.",
    image: placeholderImage(800, 520, "Clean Water"),
    gallery: [placeholderImage(640, 420, "Gallery 1")],
    impact: [{ label: "Households served", value: 350, suffix: "+" }],
    partners: ["Partner Placeholder"],
    status: "Completed",
    year: "2025",
  },
  {
    id: "p4",
    slug: "tree-planting-drive",
    title: "Green Wonderland Tree Drive",
    category: "Environment",
    excerpt: "Planting and adopting trees across partner schools to fight erosion and heat.",
    description: "Placeholder description — species planted, survival rates, school partners.",
    image: placeholderImage(800, 520, "Tree Drive"),
    gallery: [placeholderImage(640, 420, "Gallery 1")],
    impact: [{ label: "Trees planted", value: 500 }],
    partners: [],
    status: "Ongoing",
    year: "2026",
  },
  {
    id: "p5",
    slug: "back-to-school-kits",
    title: "Back-to-School Kits",
    category: "Education",
    excerpt: "Distributing learning kits and paying exam fees for indigent students.",
    description: "Placeholder description — kit contents, selection criteria, beneficiary stories.",
    image: placeholderImage(800, 520, "School Kits"),
    gallery: [placeholderImage(640, 420, "Gallery 1")],
    impact: [{ label: "Students supported", value: 200 }],
    partners: [],
    status: "Upcoming",
    year: "2026",
  },
  {
    id: "p6",
    slug: "global-twin-club-exchange",
    title: "Global Twin-Club Exchange",
    category: "International",
    excerpt: "Cultural and service exchange with twin Rotaract clubs across three continents.",
    description: "Placeholder description — twin clubs, joint projects and exchange calendar.",
    image: placeholderImage(800, 520, "Twin Club"),
    gallery: [placeholderImage(640, 420, "Gallery 1")],
    impact: [{ label: "Countries connected", value: 4 }],
    partners: [],
    status: "Ongoing",
    year: "2026",
  },
];
