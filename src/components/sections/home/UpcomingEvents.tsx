/**
 * UpcomingEvents — events from the Events tab of the content Sheet.
 * Past events are hidden automatically; the next three show.
 */
import { motion } from "framer-motion";
import { useContent } from "@/context/ContentContext";
import { EventCard } from "@/components/shared/EventCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { staggerContainer, viewportOnce } from "@/animations/variants";

export function UpcomingEvents() {
  const { events } = useContent();

  // Hide events whose date has passed; soonest first
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = [...events]
    .filter((e) => !e.date || e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  if (upcoming.length === 0) return null;

  return (
    <section className="section bg-surface">
      <div className="container">
        <SectionHeading
          eyebrow="Mark Your Calendar"
          title="Upcoming events"
          subtitle="Meetings, outreaches and masterclasses — everyone is welcome as a guest."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {upcoming.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
