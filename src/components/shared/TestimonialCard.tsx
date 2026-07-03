/**
 * TestimonialCard — member quote with photo, name and position.
 */
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import type { Testimonial } from "@/types";
import { Card } from "@/components/ui/card";
import { fadeUp } from "@/animations/variants";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.figure variants={fadeUp}>
      <Card className="flex h-full flex-col p-8 hover:shadow-card-hover">
        <Quote aria-hidden className="size-8 text-crimson-200" />
        <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-body">
          “{testimonial.quote}”
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-4 border-t border-navy-100 pt-6">
          <img
            src={testimonial.photo}
            alt={`Photo of ${testimonial.name}`}
            loading="lazy"
            className="size-12 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-semibold text-navy">{testimonial.name}</p>
            <p className="text-xs text-muted">{testimonial.position}</p>
          </div>
        </figcaption>
      </Card>
    </motion.figure>
  );
}
