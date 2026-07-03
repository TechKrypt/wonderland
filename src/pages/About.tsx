/**
 * ABOUT — story, timeline, mission/vision/values, leadership,
 * sponsor club, gallery, FAQs and closing CTA.
 */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Compass, Eye, Gem } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Timeline } from "@/components/shared/Timeline";
import { Gallery } from "@/components/shared/Gallery";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TIMELINE } from "@/data/timeline";
import { LEADERSHIP } from "@/data/leadership";
import { GALLERY_IMAGES } from "@/data/gallery";
import { GENERAL_FAQS } from "@/data/faqs";
import { SITE } from "@/constants/site";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

const PILLARS = [
  {
    icon: Compass,
    title: "Mission",
    body: "Placeholder mission statement — develop young leaders through service, fellowship and professional growth, powered by digital collaboration.",
  },
  {
    icon: Eye,
    title: "Vision",
    body: "Placeholder vision statement — a borderless generation of servant leaders creating measurable change in every community they touch.",
  },
  {
    icon: Gem,
    title: "Core Values",
    body: "Service · Fellowship · Integrity · Diversity · Leadership. Placeholder — describe what each value means in practice for Wonderland.",
  },
];

export default function About() {
  useSEO("About", "Our story, mission, vision, values and the leaders behind the Rotaract E-Club of Wonderland.");

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Our story"
        subtitle={`How a group of young people in ${SITE.district} reimagined what a service club could be.`}
      />

      {/* Timeline */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Journey"
              title={`Chartered ${SITE.charterYear} — and just getting started`}
              subtitle="Placeholder history intro — replace with the club's founding story and how it grew."
              className="mb-0"
            />
          </div>
          <Timeline items={TIMELINE} />
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section bg-surface">
        <div className="container">
          <SectionHeading eyebrow="What Drives Us" title="Mission, vision & values" />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-6 md:grid-cols-3"
          >
            {PILLARS.map((p) => (
              <motion.div key={p.title} variants={fadeUp}>
                <Card className="h-full p-8 text-center hover:shadow-card-hover">
                  <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-crimson-50">
                    <p.icon aria-hidden className="size-6 text-crimson" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Club Leadership"
            title="The board of directors"
            subtitle="Elected annually to steward the club's projects, finances and public image."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6"
          >
            {LEADERSHIP.map((leader) => (
              <motion.div key={leader.id} variants={fadeUp} className="text-center">
                <img
                  src={leader.photo}
                  alt={`${leader.name}, ${leader.role}`}
                  loading="lazy"
                  className="mx-auto aspect-square w-full rounded-2xl object-cover shadow-card"
                />
                <h3 className="mt-3 text-sm font-semibold">{leader.name}</h3>
                <p className="text-xs text-crimson">{leader.role}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Sponsor club + district */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mx-auto mt-14 max-w-2xl rounded-2xl border border-navy-100 bg-surface p-8 text-center shadow-card"
          >
            <p className="eyebrow justify-center">Sponsored & Supported</p>
            <p className="mt-3 text-lg font-heading font-semibold text-navy">{SITE.sponsorClub}</p>
            <p className="mt-1 text-sm text-muted">Rotary International · {SITE.district}</p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section bg-surface">
        <div className="container">
          <SectionHeading eyebrow="Moments" title="Life at Wonderland" />
          <Gallery images={GALLERY_IMAGES} />
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <FAQAccordion faqs={GENERAL_FAQS} />
        </div>
      </section>

      {/* CTA */}
      <section className="section pt-0">
        <div className="container">
          <div className="rounded-2xl bg-cta-gradient p-10 text-center text-white sm:p-14">
            <h2 className="text-display-md text-white">Ready to write the next chapter with us?</h2>
            <div className="mt-8">
              <Button size="lg" variant="gold" asChild>
                <Link to="/membership">Start Your Application</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
