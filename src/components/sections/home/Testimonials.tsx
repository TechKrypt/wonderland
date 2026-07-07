/**
 * Testimonials — member voices from the Testimonials tab.
 */
import { motion } from "framer-motion";
import { useContent } from "@/context/ContentContext";
import { TestimonialCard } from "@/components/shared/TestimonialCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { staggerContainer, viewportOnce } from "@/animations/variants";

export function Testimonials() {
  const { testimonials } = useContent();
  return (
    <section className="section bg-surface">
      <div className="container">
        <SectionHeading eyebrow="Member Voices" title="What Wonderlanders say" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 md:grid-cols-3"
        >
          {testimonials.slice(0, 3).map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
