/**
 * TRAINING HUB RESOURCES — editable placeholder content.
 * Replace url with real YouTube embed links / file URLs.
 */
import type { TrainingResource } from "@/types";
import { PLACEHOLDER_YOUTUBE } from "@/constants/site";

export const TRAINING_RESOURCES: TrainingResource[] = [
  {
    id: "tr1",
    title: "New Member Orientation",
    type: "video",
    description: "Everything a new Wonderlander needs to know in their first 30 days.",
    url: PLACEHOLDER_YOUTUBE,
    category: "Orientation",
  },
  {
    id: "tr2",
    title: "Club Handbook (PDF)",
    type: "download",
    description: "Constitution, bylaws and club culture in one document.",
    url: "#",
    category: "Orientation",
  },
  {
    id: "tr3",
    title: "What is Rotary? A 10-Minute Primer",
    type: "video",
    description: "Rotary International, Rotaract and the Avenues of Service explained.",
    url: PLACEHOLDER_YOUTUBE,
    category: "Rotary Basics",
  },
  {
    id: "tr4",
    title: "The Four-Way Test in Practice",
    type: "reading",
    description: "A short reading on applying Rotary ethics to everyday decisions.",
    url: "#",
    category: "Rotary Basics",
  },
  {
    id: "tr5",
    title: "Leading Volunteer Teams",
    type: "video",
    description: "A masterclass on motivating and coordinating distributed volunteers.",
    url: PLACEHOLDER_YOUTUBE,
    category: "Leadership",
  },
  {
    id: "tr6",
    title: "Project Planning Template (Download)",
    type: "download",
    description: "The exact template our directors use to scope service projects.",
    url: "#",
    category: "Leadership",
  },
  {
    id: "tr7",
    title: "Brand & Communications Kit",
    type: "download",
    description: "Logos, colours and caption guides for club publicity.",
    url: "#",
    category: "Resources",
  },
  {
    id: "tr8",
    title: "District 9142 Directory",
    type: "reading",
    description: "Key district contacts and how to reach them.",
    url: "#",
    category: "Resources",
  },
];
