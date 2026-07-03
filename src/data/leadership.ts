/**
 * CLUB LEADERSHIP — editable placeholder content.
 */
import type { Leader } from "@/types";
import { placeholderImage } from "@/constants/site";

export const LEADERSHIP: Leader[] = [
  { id: "l1", name: "Name Placeholder", role: "President", photo: placeholderImage(400, 400, "President"), bio: "Short bio placeholder." },
  { id: "l2", name: "Name Placeholder", role: "Vice President", photo: placeholderImage(400, 400, "VP"), bio: "Short bio placeholder." },
  { id: "l3", name: "Name Placeholder", role: "Secretary", photo: placeholderImage(400, 400, "Secretary"), bio: "Short bio placeholder." },
  { id: "l4", name: "Name Placeholder", role: "Treasurer", photo: placeholderImage(400, 400, "Treasurer"), bio: "Short bio placeholder." },
  { id: "l5", name: "Name Placeholder", role: "Service Projects Director", photo: placeholderImage(400, 400, "Projects"), bio: "Short bio placeholder." },
  { id: "l6", name: "Name Placeholder", role: "Public Image Director", photo: placeholderImage(400, 400, "PR"), bio: "Short bio placeholder." },
];
