/**
 * CONTACT — contact form (Google Sheets), meeting info,
 * social links, map placeholder and FAQs.
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { FormField } from "@/components/shared/FormField";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { useContent } from "@/context/ContentContext";
import { contactSchema, type ContactFormValues } from "@/forms/schemas";
import { submitForm } from "@/services/formService";
import { FORM_ENDPOINTS, SOCIALS } from "@/constants/site";
import { fadeUp, viewportOnce } from "@/animations/variants";
import { cn } from "@/utils/cn";

export default function Contact() {
  const { faqs, site } = useContent();
  useSEO("Contact", "Reach the Rotaract E-Club of Wonderland — enquiries, partnerships and meeting information.");

  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (values: ContactFormValues) => {
    const result = await submitForm(FORM_ENDPOINTS.contact, { form: "contact", ...values });
    setStatus(result);
    if (result.ok) reset();
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk"
        subtitle="Questions, partnerships or press — we read everything and reply within 48 hours."
      />

      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          {/* Form */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <Card className="p-8 sm:p-10">
              <h2 className="text-xl font-semibold">Send a message</h2>
              <p className="mt-1 text-sm text-muted">
                Submissions land in the club's Google Sheet via the configurable endpoint.
              </p>
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 grid gap-6 sm:grid-cols-2">
                <FormField id="name" label="Name" required error={errors.name?.message}>
                  <Input id="name" autoComplete="name" placeholder="Your name" {...register("name")} />
                </FormField>
                <FormField id="contact-email" label="Email" required error={errors.email?.message}>
                  <Input id="contact-email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} />
                </FormField>
                <div className="sm:col-span-2">
                  <FormField id="subject" label="Subject" required error={errors.subject?.message}>
                    <Select id="subject" defaultValue="" {...register("subject")}>
                      <option value="" disabled>Select a subject</option>
                      <option>General enquiry</option>
                      <option>Partnership</option>
                      <option>Sponsorship</option>
                      <option>Membership</option>
                      <option>Press / Media</option>
                    </Select>
                  </FormField>
                </div>
                <div className="sm:col-span-2">
                  <FormField id="message" label="Message" required error={errors.message?.message}>
                    <Textarea id="message" placeholder="How can we help?" {...register("message")} />
                  </FormField>
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 aria-hidden className="animate-spin" /> : <Send aria-hidden />}
                    Send Message
                  </Button>
                  {status && (
                    <p role="status" className={cn("mt-4 text-sm", status.ok ? "text-success" : "text-crimson")}>
                      {status.message}
                    </p>
                  )}
                </div>
              </form>
            </Card>
          </motion.div>

          {/* Info column */}
          <div className="space-y-6">
            <Card className="p-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Meeting Information</h2>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex gap-3">
                  <CalendarDays aria-hidden className="mt-0.5 size-5 shrink-0 text-crimson" />
                  <span>
                    <strong className="font-semibold text-navy">{site.meeting.day}</strong>
                    <br />
                    {site.meeting.time} · {site.meeting.platform}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Mail aria-hidden className="mt-0.5 size-5 shrink-0 text-crimson" />
                  <a href={`mailto:${site.email}`} className="hover:text-crimson">{site.email}</a>
                </li>
                <li className="flex gap-3">
                  <Phone aria-hidden className="mt-0.5 size-5 shrink-0 text-crimson" />
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-crimson">{site.phone}</a>
                </li>
                <li className="flex gap-3">
                  <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-crimson" />
                  {site.address}
                </li>
              </ul>
            </Card>

            <Card className="p-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Follow Us</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {SOCIALS.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block rounded-full border border-navy-200 px-4 py-1.5 text-sm font-medium text-body transition-colors hover:border-crimson hover:text-crimson"
                    >
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Map placeholder */}
            <div
              role="img"
              aria-label="Map placeholder — embed a Google Map here"
              className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-navy-200 bg-navy-100/50 text-center text-sm text-muted"
            >
              <span>
                Map placeholder
                <br />
                <span className="text-xs">(swap for a Google Maps embed in Contact.tsx)</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-surface">
        <div className="container max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Before you write" />
          <FAQAccordion faqs={faqs.contact} />
        </div>
      </section>
    </>
  );
}
