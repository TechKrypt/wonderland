/**
 * NEWS ARTICLE — full story page at /news/:slug.
 * The article text comes from the "Body" column of the News tab
 * in the content Sheet. Paragraphs = line breaks in the cell.
 */
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useContent } from "@/context/ContentContext";
import { useSEO } from "@/hooks/useSEO";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NewsCard } from "@/components/shared/NewsCard";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { formatDate } from "@/utils/format";
import { fadeUp, staggerContainer } from "@/animations/variants";

export default function NewsArticle() {
  const { slug } = useParams<{ slug: string }>();
  const { news, ready } = useContent();

  const post = news.find((p) => p.slug === slug);
  useSEO(post?.title ?? "News", post?.excerpt);

  // Remote content may still be loading on a direct visit
  if (!post && !ready) return <PageSkeleton />;

  if (!post) {
    return (
      <div className="container pb-24 pt-36">
        <EmptyState
          title="Story not found"
          description="This story may have been unpublished or the link is incorrect."
        />
        <div className="mt-8 text-center">
          <Button variant="outline" asChild>
            <Link to="/news">
              <ArrowLeft aria-hidden /> All news
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  // Split the body cell into paragraphs on line breaks;
  // fall back to the excerpt if no body was written.
  const paragraphs = (post.body ?? post.excerpt)
    .split(/\r?\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const related = news.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3);

  return (
    <>
      {/* Header */}
      <section className="bg-navy pb-14 pt-28 text-white sm:pt-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="container max-w-3xl"
        >
          <motion.div variants={fadeUp}>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-300 hover:text-white"
            >
              <ArrowLeft aria-hidden className="size-4" /> All news
            </Link>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-3 text-xs text-navy-300">
            <Badge variant="gold">{post.category}</Badge>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden>·</span>
            <span>{post.readMinutes} min read</span>
          </motion.div>
          <motion.h1 variants={fadeUp} className="mt-4 text-display-lg text-white">
            {post.title}
          </motion.h1>
        </motion.div>
      </section>

      {/* Body */}
      <article className="section">
        <div className="container max-w-3xl">
          <motion.img
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            src={post.image}
            alt={post.title}
            className="w-full rounded-2xl shadow-card"
          />
          <div className="mt-10 space-y-6">
            {paragraphs.map((paragraph, i) => (
              <p key={i} className="leading-relaxed text-body">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>

      {/* Related stories */}
      {related.length > 0 && (
        <section className="section bg-surface">
          <div className="container">
            <h2 className="mb-8 text-display-md">More from {post.category}</h2>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6 md:grid-cols-3"
            >
              {related.map((p) => (
                <NewsCard key={p.id} post={p} />
              ))}
            </motion.div>
          </div>
        </section>
      )}
    </>
  );
}
