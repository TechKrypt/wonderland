/**
 * Partners — logo marquee from the Partners tab.
 */
import { useContent } from "@/context/ContentContext";
import { PartnersMarquee } from "@/components/shared/PartnersMarquee";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Partners() {
  const { partners } = useContent();
  return (
    <section className="section pt-0">
      <div className="container">
        <SectionHeading
          eyebrow="Partners & Sponsors"
          title="Trusted by organisations that share our mission"
        />
        <PartnersMarquee partners={partners} />
      </div>
    </section>
  );
}
