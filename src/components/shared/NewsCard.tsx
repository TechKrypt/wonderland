/**
 * NewsCard — blog/news preview card.
 */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { NewsPost } from "@/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/utils/format";
import { fadeUp } from "@/animations/variants";

export function NewsCard({ post }: { post: NewsPost }) {
  return (
    <motion.article variants={fadeUp}>
      <Card className="group flex h-full flex-col overflow-hidden hover:shadow-card-hover">
        <div className="aspect-[8/5] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3 text-xs text-muted">
            <Badge variant="navy">{post.category}</Badge>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden>·</span>
            <span>{post.readMinutes} min read</span>
          </div>
          <h3 className="mt-3 flex-1 text-lg font-semibold leading-snug transition-colors group-hover:text-crimson">
            {post.title}
          </h3>
          <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
          <Link
            to={`/news/${post.slug}`}
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-crimson hover:text-crimson-700"
          >
            Read more <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>
      </Card>
    </motion.article>
  );
}
