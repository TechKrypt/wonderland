/**
 * NewsletterCTA — email capture band.
 */
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/animations/variants";
import { NewsletterForm } from "@/components/shared/NewsletterForm";

export function NewsletterCTA() {
  return (
    <section className="section pt-0">
      <div className="container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl rounded-2xl border border-navy-100 bg-surface p-8 text-center shadow-card sm:p-12"
        >
          <h2 className="text-display-md">Stay in the loop</h2>
          <p className="mt-3 text-muted">
            One email a month: project stories, event invites, and how to get involved.
          </p>
          <div className="mx-auto mt-6 max-w-md">
            <NewsletterForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
