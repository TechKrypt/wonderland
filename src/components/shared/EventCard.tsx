/**
 * EventCard — upcoming events with register + calendar actions.
 */
import { motion } from "framer-motion";
import { CalendarPlus, Clock, MapPin } from "lucide-react";
import type { ClubEvent } from "@/types";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fadeUp } from "@/animations/variants";

export function EventCard({ event }: { event: ClubEvent }) {
  const d = new Date(event.date);
  const day = d.toLocaleDateString("en-GB", { day: "2-digit" });
  const month = d.toLocaleDateString("en-GB", { month: "short" });

  return (
    <motion.div variants={fadeUp}>
      <Card className="flex h-full flex-col p-6 hover:shadow-card-hover">
        <div className="flex items-start gap-4">
          {/* Date block */}
          <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-xl bg-navy text-white">
            <span className="font-stat text-xl font-bold leading-none">{day}</span>
            <span className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-navy-300">
              {month}
            </span>
          </div>
          <div>
            <h3 className="font-semibold leading-snug">{event.title}</h3>
            <div className="mt-2 space-y-1 text-xs text-muted">
              <p className="flex items-center gap-1.5">
                <Clock aria-hidden className="size-3.5" /> {event.time}
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin aria-hidden className="size-3.5" /> {event.location}
              </p>
            </div>
          </div>
        </div>
        <p className="mt-4 flex-1 text-sm text-muted">{event.description}</p>
        <div className="mt-5 flex gap-3">
          <Button size="sm" asChild>
            <a href={event.registerUrl}>Register</a>
          </Button>
          <Button size="sm" variant="outline" asChild>
            <a href={event.calendarUrl} aria-label={`Add ${event.title} to calendar`}>
              <CalendarPlus aria-hidden />
              Calendar
            </a>
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
