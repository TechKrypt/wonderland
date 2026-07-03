/**
 * useSEO — lightweight per-page SEO without extra dependencies.
 * Sets document title and meta description on mount.
 */
import { useEffect } from "react";
import { SITE } from "@/constants/site";

export function useSEO(title: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : SITE.name;
    if (description) {
      let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = "description";
        document.head.appendChild(tag);
      }
      tag.content = description;
    }
  }, [title, description]);
}
