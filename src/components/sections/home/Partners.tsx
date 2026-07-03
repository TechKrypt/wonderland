/**
 * Partners — logo marquee.
 */
import { PARTNERS } from "@/data/partners";
import { PartnersMarquee } from "@/components/shared/PartnersMarquee";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Partners() {
  return (
    <section className="section pt-0">
      <div className="container">
        <SectionHeading
          eyebrow="Partners & Sponsors"
          title="Trusted by organisations that share our mission"
        />
        <PartnersMarquee partners={PARTNERS} />
      </div>
    </section>
  );
}
