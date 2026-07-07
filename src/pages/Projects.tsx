/**
 * PROJECTS — filterable, searchable project catalogue with
 * an inline detail view (gallery + impact + partners).
 */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { PageHero } from "@/components/shared/PageHero";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { SearchBar } from "@/components/shared/SearchBar";
import { EmptyState } from "@/components/shared/EmptyState";
import { Gallery } from "@/components/shared/Gallery";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PartnersMarquee } from "@/components/shared/PartnersMarquee";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useContent } from "@/context/ContentContext";
import { formatNumber } from "@/utils/format";
import { staggerContainer, viewportOnce, fadeUp } from "@/animations/variants";
import { cn } from "@/utils/cn";
import type { Project } from "@/types";

export default function Projects() {
  const { projects, partners } = useContent();
  useSEO("Projects", "Explore the service projects of the Rotaract E-Club of Wonderland — health, education, environment and more.");

  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Project | null>(null);

  // Category pills derive from the live data — new Sheet categories appear automatically
  const categories = useMemo(
    () => [...new Set(projects.map((p) => p.category))],
    [projects],
  );

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCategory = category === "All" || p.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [projects, category, query]);

  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Projects that move communities"
        subtitle="Every project starts with a need, is designed online, and delivered on the ground."
      />

      <section className="section">
        <div className="container">
          <AnimatePresence mode="wait">
            {selected ? (
              /* ── Project detail view ─────────────────────── */
              <motion.div
                key="detail"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <Button variant="ghost" size="sm" onClick={() => setSelected(null)}>
                  <ArrowLeft aria-hidden /> All projects
                </Button>
                <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
                  <div>
                    <img
                      src={selected.image}
                      alt={selected.title}
                      className="w-full rounded-2xl shadow-card"
                    />
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <Badge>{selected.category}</Badge>
                      <Badge variant="navy">{selected.status}</Badge>
                      <Badge variant="outline">{selected.year}</Badge>
                    </div>
                    <h1 className="mt-4 text-display-md">{selected.title}</h1>
                    <p className="mt-4 leading-relaxed text-muted">{selected.description}</p>
                    {selected.partners.length > 0 && (
                      <p className="mt-4 text-sm text-muted">
                        <span className="font-semibold text-navy">Partners:</span>{" "}
                        {selected.partners.join(", ")}
                      </p>
                    )}
                  </div>
                  <div className="space-y-8">
                    {/* Impact stats */}
                    <div className="rounded-2xl bg-navy p-8 text-white">
                      <h2 className="text-sm font-semibold uppercase tracking-wider text-navy-300">
                        Impact
                      </h2>
                      <dl className="mt-4 space-y-5">
                        {selected.impact.map((i) => (
                          <div key={i.label}>
                            <dd className="font-stat text-3xl font-extrabold">
                              {formatNumber(i.value)}
                              {i.suffix}
                            </dd>
                            <dt className="text-sm text-navy-300">{i.label}</dt>
                          </div>
                        ))}
                      </dl>
                    </div>
                    {/* Gallery */}
                    <div>
                      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
                        Gallery
                      </h2>
                      <Gallery
                        images={selected.gallery.map((src, i) => ({
                          id: `${selected.id}-g${i}`,
                          src,
                          alt: `${selected.title} photo ${i + 1}`,
                        }))}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* ── Catalogue view ──────────────────────────── */
              <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {/* Filters + search */}
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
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
                  <SearchBar value={query} onChange={setQuery} label="projects" placeholder="Search projects…" />
                </div>

                {/* Grid */}
                {filtered.length > 0 ? (
                  <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                  >
                    {filtered.map((project) => (
                      <ProjectCard key={project.id} project={project} onSelect={setSelected} />
                    ))}
                  </motion.div>
                ) : (
                  <div className="mt-10">
                    <EmptyState
                      title="No projects found"
                      description="Try a different category or search term."
                      actionLabel="Clear filters"
                      onAction={() => {
                        setCategory("All");
                        setQuery("");
                      }}
                    />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Partners */}
      <section className="section bg-surface">
        <div className="container">
          <SectionHeading eyebrow="Delivered With" title="Project partners" />
          <PartnersMarquee partners={partners} />
        </div>
      </section>

      {/* Volunteer CTA */}
      <section className="section">
        <div className="container">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="rounded-2xl bg-cta-gradient p-10 text-center text-white sm:p-14"
          >
            <h2 className="text-display-md text-white">Volunteer on the next project</h2>
            <p className="mx-auto mt-3 max-w-xl text-navy-100">
              You don't need to be a member to lend a hand — every outreach welcomes friends of the club.
            </p>
            <div className="mt-8">
              <Button size="lg" variant="gold" asChild>
                <Link to="/contact">Get Involved</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
