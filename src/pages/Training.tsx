/**
 * TRAINING HUB — orientation, Rotary basics, leadership,
 * downloads, embedded videos and a certificates placeholder.
 */
import { motion } from "framer-motion";
import { Award, BookOpen, Download, PlayCircle } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { YouTubeEmbed } from "@/components/shared/YouTubeEmbed";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useContent } from "@/context/ContentContext";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";
import type { TrainingResource } from "@/types";

const CATEGORIES: TrainingResource["category"][] = [
  "Orientation",
  "Rotary Basics",
  "Leadership",
  "Resources",
];

const TYPE_META = {
  video: { icon: PlayCircle, label: "Video" },
  download: { icon: Download, label: "Download" },
  reading: { icon: BookOpen, label: "Reading" },
} as const;

function ResourceCard({ resource }: { resource: TrainingResource }) {
  const meta = TYPE_META[resource.type];
  return (
    <motion.div variants={fadeUp}>
      <Card className="flex h-full flex-col p-6 hover:shadow-card-hover">
        <div className="flex items-center justify-between">
          <Badge variant="navy">
            <meta.icon aria-hidden className="mr-1.5 size-3.5" />
            {meta.label}
          </Badge>
        </div>
        <h3 className="mt-4 font-semibold leading-snug">{resource.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{resource.description}</p>
        {resource.type === "video" ? (
          <div className="mt-4">
            <YouTubeEmbed url={resource.url} title={resource.title} />
          </div>
        ) : (
          <Button variant="outline" size="sm" className="mt-4 w-fit" asChild>
            <a href={resource.url}>
              <meta.icon aria-hidden />
              {resource.type === "download" ? "Download" : "Read"}
            </a>
          </Button>
        )}
      </Card>
    </motion.div>
  );
}

export default function Training() {
  const { training } = useContent();
  useSEO("Training Hub", "Orientation, Rotary basics, leadership masterclasses and downloadable resources for members.");

  return (
    <>
      <PageHero
        eyebrow="Training Hub"
        title="Learn the Rotaract way"
        subtitle="Everything you need to grow from new member to club leader — videos, guides and templates."
      />

      {CATEGORIES.map((category, idx) => {
        const items = training.filter((r) => r.category === category);
        return (
          <section key={category} className={idx % 2 === 1 ? "section bg-surface" : "section"}>
            <div className="container">
              <SectionHeading align="left" eyebrow={`Module ${idx + 1}`} title={category} />
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="grid gap-6 md:grid-cols-2"
              >
                {items.map((r) => (
                  <ResourceCard key={r.id} resource={r} />
                ))}
              </motion.div>
            </div>
          </section>
        );
      })}

      {/* Certificates placeholder */}
      <section className="section">
        <div className="container">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mx-auto max-w-2xl rounded-2xl border border-dashed border-navy-200 bg-surface p-10 text-center"
          >
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-gold/15">
              <Award aria-hidden className="size-7 text-gold-dark" />
            </div>
            <h2 className="mt-5 text-display-md">Certificates</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              Coming soon — members will be able to download completion certificates for each
              training module here. (Placeholder for the future member portal.)
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
