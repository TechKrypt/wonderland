/**
 * PartnersMarquee — infinitely scrolling partner logo carousel.
 * Duplicates the logo list to create a seamless loop.
 */
import type { Partner } from "@/types";

export function PartnersMarquee({ partners }: { partners: Partner[] }) {
  const loop = [...partners, ...partners];
  return (
    <div className="relative overflow-hidden" aria-label="Our partners and sponsors">
      {/* Edge fades */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />
      <ul className="flex w-max animate-marquee items-center gap-12 motion-reduce:animate-none">
        {loop.map((p, i) => (
          <li key={`${p.id}-${i}`} className="shrink-0 opacity-70 transition-opacity hover:opacity-100">
            <img src={p.logo} alt={p.name} loading="lazy" className="h-12 w-auto rounded-md" />
          </li>
        ))}
      </ul>
    </div>
  );
}
