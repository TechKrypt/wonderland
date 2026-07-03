/**
 * IMPACT STATISTICS — every number here is editable.
 * The animated counters on the homepage read directly from this file.
 */
import { Users, FolderKanban, Clock, MapPin, HeartHandshake } from "lucide-react";
import type { Statistic } from "@/types";

export const IMPACT_STATS: Statistic[] = [
  { id: "members", label: "Active Members", value: 48, suffix: "+", icon: Users },
  { id: "projects", label: "Projects Delivered", value: 12, icon: FolderKanban },
  { id: "hours", label: "Volunteer Hours", value: 3200, suffix: "+", icon: Clock },
  { id: "communities", label: "Communities Served", value: 9, icon: MapPin },
  { id: "lives", label: "Lives Impacted", value: 5000, suffix: "+", icon: HeartHandshake },
];
