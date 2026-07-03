/**
 * TESTIMONIALS — editable placeholder content.
 */
import type { Testimonial } from "@/types";
import { placeholderImage } from "@/constants/site";

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Member Name Placeholder",
    position: "Club President",
    quote:
      "Wonderland proved that distance is no barrier to impact. Placeholder quote — replace with a real testimonial.",
    photo: placeholderImage(160, 160, "Photo"),
  },
  {
    id: "t2",
    name: "Member Name Placeholder",
    position: "Service Projects Director",
    quote:
      "I joined for the service and stayed for the family. Placeholder quote — replace with a real testimonial.",
    photo: placeholderImage(160, 160, "Photo"),
  },
  {
    id: "t3",
    name: "Member Name Placeholder",
    position: "New Member, 2026",
    quote:
      "The mentorship here fast-tracked my professional growth. Placeholder quote — replace with a real testimonial.",
    photo: placeholderImage(160, 160, "Photo"),
  },
];
