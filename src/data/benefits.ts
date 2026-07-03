/**
 * WHY JOIN US — benefits grid content.
 */
import {
  Crown,
  Network,
  HeartHandshake,
  Globe2,
  Briefcase,
  Users,
} from "lucide-react";
import type { Benefit } from "@/types";

export const BENEFITS: Benefit[] = [
  {
    title: "Leadership",
    description: "Lead real projects, chair committees and grow into district roles.",
    icon: Crown,
  },
  {
    title: "Networking",
    description: "Connect with driven young professionals across industries and borders.",
    icon: Network,
  },
  {
    title: "Community Service",
    description: "Design and deliver projects that create measurable local impact.",
    icon: HeartHandshake,
  },
  {
    title: "International Opportunities",
    description: "Twin clubs, exchanges and Rotary International events worldwide.",
    icon: Globe2,
  },
  {
    title: "Professional Development",
    description: "Masterclasses, certifications and hands-on skills that advance careers.",
    icon: Briefcase,
  },
  {
    title: "Mentorship",
    description: "Learn directly from Rotarians and senior professionals who invest in you.",
    icon: Users,
  },
];
