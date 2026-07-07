/**
 * Hero — full-viewport opening with a crossfading background
 * image carousel, headline and dual CTAs.
 * Edit HERO_IMAGES to change the rotation.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { useContent } from "@/context/ContentContext";

const HERO_IMAGES = [
  "/images/DRRInstallation1.jpg",
  "/images/DRRInstallation2.jpg",
  "/images/DRRInstallation3.jpg",
];

const SLIDE_DURATION = 6000; // ms per image

export function Hero() {
  const { site } = useContent();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % HERO_IMAGES.length),
      SLIDE_DURATION,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden bg-navy text-white">
      {/* ── Background carousel ── */}
      <AnimatePresence>
        <motion.img
          key={HERO_IMAGES[index]}
          src={HERO_IMAGES[index]}
          alt=""
          aria-hidden
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: 7 } }}
          className="absolute inset-0 size-full object-cover"
        />
      </AnimatePresence>
      <div aria-hidden className="absolute inset-0 bg-hero-gradient" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="container relative py-32"
      >
        <motion.p variants={fadeUp} className="eyebrow !text-gold">
          {site.district} · Chartered {site.charterYear}
        </motion.p>

        {/* Headline — edit freely */}
        <motion.h1 variants={fadeUp} className="mt-4 max-w-3xl text-display-xl text-white">
          Young Professionals. Borderless service. Real impact.
        </motion.h1>

        {/* Subheading — edit freely */}
        <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100">
          A borderless community of young professionals serving humanity through service 
          projects, leadership training and professional development.
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
          <Button size="lg" asChild>
            <Link to="/membership">
              Join Us <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button size="lg" variant="inverse-outline" asChild>
            <Link to="/about">
              <PlayCircle aria-hidden />
              Learn More
            </Link>
          </Button>
        </motion.div>
      </motion.div>

      {/* Bottom fade into page background */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}