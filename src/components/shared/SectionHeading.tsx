/**
 * SectionHeading — eyebrow + title + optional subtitle used
 * to open every content section consistently.
 */
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/animations/variants";
import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        "mb-12 max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className={cn("text-display-md", dark && "text-white")}>{title}</h2>
      {subtitle && (
        <p className={cn("mt-4 text-base leading-relaxed", dark ? "text-navy-200" : "text-muted")}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
