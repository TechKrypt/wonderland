/**
 * PageHero — compact hero used at the top of inner pages.
 */
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { Breadcrumbs } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy pb-16 pt-28 text-white sm:pb-20 sm:pt-32">
      {/* Decorative radial accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-crimson/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-24 size-80 rounded-full bg-gold/10 blur-3xl"
      />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="container relative"
      >
        <motion.div variants={fadeUp}>
          <Breadcrumbs dark />
        </motion.div>
        <motion.p variants={fadeUp} className="eyebrow mt-6 !text-gold">
          {eyebrow}
        </motion.p>
        <motion.h1 variants={fadeUp} className="mt-3 max-w-3xl text-display-lg text-white">
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p variants={fadeUp} className="mt-4 max-w-2xl text-base text-navy-200 sm:text-lg">
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
