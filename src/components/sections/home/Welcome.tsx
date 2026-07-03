/**
 * Welcome — "What is Rotaract?" and "What makes an e-club different?"
 */
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Globe2, Laptop } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

const ITEMS = [
  {
    icon: Globe2,
    title: "What is Rotaract?",
    body: "Rotaract is Rotary International's global movement of young leaders — 200,000+ members developing professional skills while serving their communities across 180+ countries.",
  },
  {
    icon: Laptop,
    title: "What makes an e-club different?",
    body: "We meet online, so membership isn't limited by geography. Members join from anywhere, collaborate digitally, and execute on-ground projects through local chapters and partners.",
  },
];

export function Welcome() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Welcome"
          title="Service without borders"
          subtitle="Placeholder intro — a short explanation of who we are and why we exist. Edit in src/components/sections/home/Welcome.tsx."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 md:grid-cols-2"
        >
          {ITEMS.map((item) => (
            <motion.div key={item.title} variants={fadeUp}>
              <Card className="h-full p-8 hover:shadow-card-hover">
                <div className="flex size-12 items-center justify-center rounded-xl bg-crimson-50">
                  <item.icon aria-hidden className="size-6 text-crimson" />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-10 text-center">
          <Button variant="outline" asChild>
            <Link to="/about">Learn More</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
