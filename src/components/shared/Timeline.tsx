/**
 * Timeline — vertical club history timeline (About page).
 */
import { motion } from "framer-motion";
import type { TimelineItem } from "@/types";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <motion.ol
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative ml-3 border-l-2 border-navy-100 pl-8"
    >
      {items.map((item) => (
        <motion.li key={item.year} variants={fadeUp} className="relative pb-10 last:pb-0">
          <span
            aria-hidden
            className="absolute -left-[41px] top-1 flex size-4 items-center justify-center rounded-full border-4 border-crimson bg-surface"
          />
          <p className="font-stat text-sm font-bold text-crimson">{item.year}</p>
          <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{item.description}</p>
        </motion.li>
      ))}
    </motion.ol>
  );
}
