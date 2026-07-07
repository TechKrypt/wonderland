/**
 * ImpactStats — animated counters band.
 * Numbers come from the Stats tab of the content Sheet
 * (fallback: src/data/stats.ts).
 */
import { motion } from "framer-motion";
import { useContent } from "@/context/ContentContext";
import { StatCard } from "@/components/shared/StatCard";
import { staggerContainer, viewportOnce } from "@/animations/variants";

export function ImpactStats() {
  const { stats } = useContent();
  return (
    <section className="relative overflow-hidden bg-navy py-16 sm:py-20">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-0 size-72 rounded-full bg-crimson/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 size-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="container relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5"
        >
          {stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
