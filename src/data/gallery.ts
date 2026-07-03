/**
 * GALLERY IMAGES — editable placeholders.
 */
import { placeholderImage } from "@/constants/site";

export const GALLERY_IMAGES = Array.from({ length: 8 }, (_, i) => ({
  id: `g${i + 1}`,
  src: placeholderImage(600, 440, `Gallery ${i + 1}`),
  alt: `Club gallery photo placeholder ${i + 1}`,
}));
