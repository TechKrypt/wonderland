/**
 * FinalCTA — full-width join banner closing the homepage.
 */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-cta-gradient py-20 text-white sm:py-28">
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-gold/15 blur-3xl" />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="container text-center"
      >
        <motion.h2 variants={fadeUp} className="mx-auto max-w-2xl text-display-lg text-white">
          Become part of something bigger
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-xl text-lg text-navy-100">
          Your skills, your schedule, your community — service that fits your life.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-10">
          <Button size="lg" variant="gold" asChild>
            <Link to="/membership">
              Join Today <ArrowRight aria-hidden />
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
