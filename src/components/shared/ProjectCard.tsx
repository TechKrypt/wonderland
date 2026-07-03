/**
 * ProjectCard — used on the homepage and the Projects page.
 */
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { fadeUp } from "@/animations/variants";

const STATUS_VARIANT = {
  Ongoing: "gold",
  Completed: "success",
  Upcoming: "navy",
} as const;

export function ProjectCard({ project, onSelect }: { project: Project; onSelect?: (p: Project) => void }) {
  return (
    <motion.div variants={fadeUp}>
      <Card className="group flex h-full flex-col overflow-hidden hover:shadow-card-hover">
        <div className="relative aspect-[3/2] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 flex gap-2">
            <Badge variant="crimson" className="bg-white/95">{project.category}</Badge>
            <Badge variant={STATUS_VARIANT[project.status]} className="bg-white/95">
              {project.status}
            </Badge>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.excerpt}</p>
          <button
            type="button"
            onClick={() => onSelect?.(project)}
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-crimson transition-colors hover:text-crimson-700"
          >
            Read more
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </Card>
    </motion.div>
  );
}
