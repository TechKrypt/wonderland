/**
 * FeaturedProjects — first three projects + link to all.
 */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { staggerContainer, viewportOnce } from "@/animations/variants";

export function FeaturedProjects() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Our Work"
          title="Featured projects"
          subtitle="A snapshot of what happens when online collaboration meets on-ground execution."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {PROJECTS.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
        <div className="mt-10 text-center">
          <Button variant="outline" asChild>
            <Link to="/projects">View All Projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
