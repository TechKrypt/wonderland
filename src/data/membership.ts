/**
 * MEMBERSHIP TYPES & PROCESS — editable placeholder content.
 */
import type { MembershipType } from "@/types";

export const MEMBERSHIP_TYPES: MembershipType[] = [
  {
    name: "Active Member",
    description: "Full membership with voting rights and project leadership eligibility.",
    fee: "₦ — placeholder / year",
    features: [
      "Vote and hold office",
      "Lead service projects",
      "District & international events",
      "Full Training Hub access",
    ],
    highlighted: true,
  },
  {
    name: "Honorary Member",
    description: "For distinguished supporters who champion the club's mission.",
    fee: "By invitation",
    features: ["Advisory participation", "Event invitations", "Recognition on our platforms"],
  },
  {
    name: "Friend of the Club",
    description: "Volunteer alongside us before committing to full membership.",
    fee: "Free",
    features: ["Join open projects", "Attend public events", "Newsletter access"],
  },
];

export const APPLICATION_STEPS = [
  { step: 1, title: "Apply Online", description: "Fill the application form below — it takes about five minutes." },
  { step: 2, title: "Meet the Club", description: "Attend a general meeting as our guest and feel the culture." },
  { step: 3, title: "Orientation", description: "Complete the new-member orientation in the Training Hub." },
  { step: 4, title: "Induction", description: "Get formally inducted and pick your first service project." },
];

export const REQUIREMENTS = [
  "Be 18 years or older",
  "Commitment to attend meetings (online) regularly",
  "Willingness to participate in at least one service project per year",
  "A device and internet connection for virtual meetings",
  "Alignment with Rotary's Four-Way Test and values",
];
