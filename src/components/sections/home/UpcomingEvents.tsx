/**
 * UpcomingEvents — next three events.
 */
import { motion } from "framer-motion";
import { EVENTS } from "@/data/events";
import { EventCard } from "@/components/shared/EventCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { staggerContainer, viewportOnce } from "@/animations/variants";

export function UpcomingEvents() {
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
          {EVENTS.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
