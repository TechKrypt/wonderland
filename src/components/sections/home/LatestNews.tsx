/**
 * LatestNews — three most recent posts.
 */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { NEWS_POSTS } from "@/data/news";
import { NewsCard } from "@/components/shared/NewsCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { staggerContainer, viewportOnce } from "@/animations/variants";

export function LatestNews() {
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
          {NEWS_POSTS.slice(0, 3).map((post) => (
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
