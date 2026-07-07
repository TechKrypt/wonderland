/**
 * NEWS — featured story, searchable & filterable blog grid,
 * newsletter CTA.
 */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { PageHero } from "@/components/shared/PageHero";
import { NewsCard } from "@/components/shared/NewsCard";
import { SearchBar } from "@/components/shared/SearchBar";
import { EmptyState } from "@/components/shared/EmptyState";
import { NewsletterForm } from "@/components/shared/NewsletterForm";
import { Badge } from "@/components/ui/badge";
import { useContent } from "@/context/ContentContext";
import { formatDate } from "@/utils/format";
import { staggerContainer, fadeUp, viewportOnce } from "@/animations/variants";
import { cn } from "@/utils/cn";

export default function News() {
  const { news } = useContent();
  useSEO("News", "Project updates, member spotlights and announcements from the Rotaract E-Club of Wonderland.");

  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const sorted = useMemo(
    () => [...news].sort((a, b) => b.date.localeCompare(a.date)),
    [news],
  );
  const featured = sorted.find((p) => p.featured);
  const rest = sorted.filter((p) => !p.featured);
  const categories = useMemo(() => [...new Set(news.map((p) => p.category))], [news]);

  const filtered = useMemo(() => {
    return rest.filter((p) => {
      const matchCategory = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [category, query, rest]);

  return (
    <>
      <PageHero
        eyebrow="News & Stories"
        title="What we've been up to"
        subtitle="Fresh from the club — projects, people and milestones."
      />

      {/* Featured story */}
      {featured && (
        <section className="section pb-0">
          <div className="container">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <Link
                to={`/news/${featured.slug}`}
                className="group grid overflow-hidden rounded-2xl border border-navy-100 bg-surface shadow-card transition-shadow hover:shadow-card-hover lg:grid-cols-2"
              >
              <div className="aspect-[8/5] overflow-hidden lg:aspect-auto">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <div className="flex items-center gap-3 text-xs text-muted">
                  <Badge>Featured</Badge>
                  <Badge variant="navy">{featured.category}</Badge>
                  <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                </div>
                <h2 className="mt-4 text-display-md transition-colors group-hover:text-crimson">
                  {featured.title}
                </h2>
                <p className="mt-3 text-muted">{featured.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-crimson">
                  Read the full story <ArrowUpRight aria-hidden className="size-4" />
                </span>
              </div>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Grid + filters */}
      <section className="section">
        <div className="container">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter news by category">
              {["All", ...categories].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                    category === cat
                      ? "border-crimson bg-crimson text-white"
                      : "border-navy-200 bg-surface text-body hover:border-crimson hover:text-crimson",
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
            <SearchBar value={query} onChange={setQuery} label="news" placeholder="Search news…" />
          </div>

          {filtered.length > 0 ? (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((post) => (
                <NewsCard key={post.id} post={post} />
              ))}
            </motion.div>
          ) : (
            <div className="mt-10">
              <EmptyState
                title="No stories found"
                description="Try a different category or search term."
                actionLabel="Clear filters"
                onAction={() => {
                  setCategory("All");
                  setQuery("");
                }}
              />
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="section bg-surface">
        <div className="container max-w-2xl text-center">
          <h2 className="text-display-md">Never miss a story</h2>
          <p className="mt-3 text-muted">Get the monthly roundup straight to your inbox.</p>
          <div className="mx-auto mt-6 max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
