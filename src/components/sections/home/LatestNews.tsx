/**
 * LatestNews — three most recent posts from the News tab.
 */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useContent } from "@/context/ContentContext";
import { NewsCard } from "@/components/shared/NewsCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { staggerContainer, viewportOnce } from "@/animations/variants";

export function LatestNews() {
  const { news } = useContent();
  const latest = [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Stories"
          title="Latest news"
          subtitle="Project updates, member spotlights and club announcements."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 md:grid-cols-3"
        >
          {latest.map((post) => (
            <NewsCard key={post.id} post={post} />
          ))}
        </motion.div>
        <div className="mt-10 text-center">
          <Button variant="outline" asChild>
            <Link to="/news">All News</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
