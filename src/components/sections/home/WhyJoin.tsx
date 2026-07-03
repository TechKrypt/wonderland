/**
 * WhyJoin — six-benefit grid.
 */
import { motion } from "framer-motion";
import { BENEFITS } from "@/data/benefits";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Card } from "@/components/ui/card";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

export function WhyJoin() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Why Join Us"
          title="More than volunteering — a launchpad"
          subtitle="Membership compounds: every project you lead builds skills, networks and stories that follow you for life."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {BENEFITS.map((b) => (
            <motion.div key={b.title} variants={fadeUp}>
              <Card className="group h-full p-7 hover:shadow-card-hover">
                <div className="flex size-11 items-center justify-center rounded-xl bg-navy-100 transition-colors group-hover:bg-crimson-50">
                  <b.icon aria-hidden className="size-5 text-navy transition-colors group-hover:text-crimson" />
                </div>
                <h3 className="mt-4 font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
