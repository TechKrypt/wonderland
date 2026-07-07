/**
 * AboutSnapshot — short club intro with mission/vision/values.
 */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";
import { placeholderImage } from "@/constants/site";
import { useContent } from "@/context/ContentContext";

const VALUES = ["Service", "Fellowship", "Integrity", "Diversity", "Leadership"];

export function AboutSnapshot() {
  const { site } = useContent();
  return (
    <section className="section bg-surface">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        {/* Image */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative"
        >
          <img
            src={placeholderImage(880, 660, "About Wonderland")}
            alt="Members of the Rotaract E-Club of Wonderland (placeholder)"
            loading="lazy"
            className="rounded-2xl shadow-card"
          />
          <div className="absolute -bottom-5 -right-3 rounded-2xl bg-navy px-6 py-4 text-white shadow-card-hover sm:-right-6">
            <p className="font-stat text-2xl font-extrabold">Est. {site.charterYear}</p>
            <p className="text-xs text-navy-300">Chartered · {site.district}</p>
          </div>
        </motion.div>

        {/* Copy */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.p variants={fadeUp} className="eyebrow">About Wonderland</motion.p>
          <motion.h2 variants={fadeUp} className="mt-3 text-display-md">
            A club built for the way young people connect today
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 leading-relaxed text-muted">
            Placeholder history — chartered in {site.charterYear} under {site.district}, Wonderland
            was founded to prove that meaningful service doesn't require a meeting hall. Edit this
            paragraph with the club's real story.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-navy-100 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-crimson">Mission</h3>
              <p className="mt-2 text-sm text-muted">
                Placeholder mission snapshot — empower young leaders to serve through technology.
              </p>
            </div>
            <div className="rounded-xl border border-navy-100 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-crimson">Vision</h3>
              <p className="mt-2 text-sm text-muted">
                Placeholder vision snapshot — a borderless generation of servant leaders.
              </p>
            </div>
          </motion.div>
          <motion.ul variants={fadeUp} className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {VALUES.map((v) => (
              <li key={v} className="flex items-center gap-1.5 text-sm font-medium text-navy">
                <Check aria-hidden className="size-4 text-success" /> {v}
              </li>
            ))}
          </motion.ul>
          <motion.div variants={fadeUp} className="mt-8">
            <Button asChild>
              <Link to="/about">Read More</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
