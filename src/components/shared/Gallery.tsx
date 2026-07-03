/**
 * Gallery — responsive image grid with placeholder images.
 */
import { motion } from "framer-motion";
import { scaleIn, staggerContainer, viewportOnce } from "@/animations/variants";

interface GalleryProps {
  images: { id: string; src: string; alt: string }[];
}

export function Gallery({ images }: GalleryProps) {
  return (
    <motion.ul
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-4"
    >
      {images.map((img) => (
        <motion.li key={img.id} variants={scaleIn} className="group overflow-hidden rounded-xl">
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="aspect-[4/3] size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </motion.li>
      ))}
    </motion.ul>
  );
}
