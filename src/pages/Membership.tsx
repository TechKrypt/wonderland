/**
 * MEMBERSHIP — why join, membership types, requirements,
 * application process and the Google Sheets-backed apply form.
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, CheckCircle2, Loader2 } from "lucide-react";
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
import { BENEFITS } from "@/data/benefits";
import { MEMBERSHIP_TYPES, APPLICATION_STEPS, REQUIREMENTS } from "@/data/membership";
import { useContent } from "@/context/ContentContext";
import { membershipSchema, type MembershipFormValues } from "@/forms/schemas";
import { submitForm } from "@/services/formService";
import { FORM_ENDPOINTS } from "@/constants/site";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";
import { cn } from "@/utils/cn";

export default function Membership() {
  const { faqs } = useContent();
  useSEO("Membership", "Join the Rotaract E-Club of Wonderland — membership types, requirements and online application.");

  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MembershipFormValues>({ resolver: zodResolver(membershipSchema) });

  const onSubmit = async (values: MembershipFormValues) => {
    const result = await submitForm(FORM_ENDPOINTS.membership, { form: "membership", ...values });
    setStatus(result);
    if (result.ok) reset();
  };

  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="Join the club that meets you where you are"
        subtitle="Five minutes to apply, a lifetime of impact."
      />

      {/* Why join (condensed) */}
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Why Join" title="What membership gives you" />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {BENEFITS.map((b) => (
              <motion.div key={b.title} variants={fadeUp} className="flex gap-4 rounded-2xl border border-navy-100 bg-surface p-6 shadow-card">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-crimson-50">
                  <b.icon aria-hidden className="size-5 text-crimson" />
                </div>
                <div>
                  <h3 className="font-semibold">{b.title}</h3>
                  <p className="mt-1 text-sm text-muted">{b.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Membership types */}
      <section className="section bg-surface">
        <div className="container">
          <SectionHeading eyebrow="Membership Types" title="Choose how you belong" />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid gap-6 md:grid-cols-3"
          >
            {MEMBERSHIP_TYPES.map((type) => (
              <motion.div key={type.name} variants={fadeUp}>
                <Card
                  className={cn(
                    "flex h-full flex-col p-8",
                    type.highlighted && "border-crimson shadow-card-hover ring-1 ring-crimson",
                  )}
                >
                  {type.highlighted && (
                    <span className="mb-3 w-fit rounded-full bg-crimson px-3 py-1 text-xs font-semibold text-white">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-semibold">{type.name}</h3>
                  <p className="mt-2 text-sm text-muted">{type.description}</p>
                  <p className="mt-4 font-stat text-2xl font-extrabold text-navy">{type.fee}</p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {type.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-body">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-success" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={type.highlighted ? "primary" : "outline"}
                    className="mt-6"
                    asChild
                  >
                    <a href="#apply">Apply Now</a>
                  </Button>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Requirements + Process */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Requirements" title="What we ask of members" className="mb-8" />
            <ul className="space-y-3">
              {REQUIREMENTS.map((r) => (
                <li key={r} className="flex items-start gap-3 rounded-xl border border-navy-100 bg-surface p-4 text-sm shadow-card">
                  <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-crimson" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Application Process" title="Four steps to induction" className="mb-8" />
            <ol className="space-y-5">
              {APPLICATION_STEPS.map((s) => (
                <li key={s.step} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy font-stat text-sm font-bold text-white">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted">{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-surface">
        <div className="container max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Membership questions, answered" />
          <FAQAccordion faqs={faqs.membership} />
        </div>
      </section>

      {/* ── Application form (posts to Google Sheets) ── */}
      <section id="apply" className="section scroll-mt-24">
        <div className="container max-w-3xl">
          <SectionHeading
            eyebrow="Apply"
            title="Membership application"
            subtitle="Submissions land in the club's Google Sheet via a configurable Apps Script endpoint."
          />
          <Card className="p-8 sm:p-10">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-6 sm:grid-cols-2">
              <FormField id="fullName" label="Full name" required error={errors.fullName?.message}>
                <Input id="fullName" autoComplete="name" placeholder="Ada Obi" {...register("fullName")} />
              </FormField>
              <FormField id="email" label="Email" required error={errors.email?.message}>
                <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} />
              </FormField>
              <FormField id="phone" label="Phone / WhatsApp" required error={errors.phone?.message}>
                <Input id="phone" type="tel" autoComplete="tel" placeholder="+234 …" {...register("phone")} />
              </FormField>
              <FormField id="dateOfBirth" label="Date of birth" required error={errors.dateOfBirth?.message}>
                <Input id="dateOfBirth" type="date" {...register("dateOfBirth")} />
              </FormField>
              <FormField id="country" label="Country" required error={errors.country?.message}>
                <Input id="country" autoComplete="country-name" placeholder="Nigeria" {...register("country")} />
              </FormField>
              <FormField id="city" label="City" required error={errors.city?.message}>
                <Input id="city" autoComplete="address-level2" placeholder="Onitsha" {...register("city")} />
              </FormField>
              <div className="sm:col-span-2">
                <FormField id="occupation" label="Occupation / field of study" required error={errors.occupation?.message}>
                  <Input id="occupation" placeholder="e.g. Software developer, Medical student…" {...register("occupation")} />
                </FormField>
              </div>
              <div className="sm:col-span-2">
                <FormField id="hearAbout" label="How did you hear about us?" required error={errors.hearAbout?.message}>
                  <Select id="hearAbout" defaultValue="" {...register("hearAbout")}>
                    <option value="" disabled>Select an option</option>
                    <option>Social media</option>
                    <option>A current member</option>
                    <option>Rotary / Rotaract event</option>
                    <option>Search engine</option>
                    <option>Other</option>
                  </Select>
                </FormField>
              </div>
              <div className="sm:col-span-2">
                <FormField id="motivation" label="Why do you want to join?" required error={errors.motivation?.message}>
                  <Textarea id="motivation" placeholder="Tell us what draws you to service and what you hope to contribute…" {...register("motivation")} />
                </FormField>
              </div>
              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 text-sm text-body">
                  <input
                    type="checkbox"
                    className="mt-0.5 size-4 accent-crimson"
                    {...register("agreeTerms")}
                  />
                  <span>
                    I confirm I am 18 or older and agree to the club's code of conduct and privacy policy.
                  </span>
                </label>
                {errors.agreeTerms && (
                  <p role="alert" className="mt-1.5 text-xs text-crimson">{errors.agreeTerms.message}</p>
                )}
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
                  {isSubmitting && <Loader2 aria-hidden className="animate-spin" />}
                  Submit Application
                </Button>
                {status && (
                  <p role="status" className={cn("mt-4 text-sm", status.ok ? "text-success" : "text-crimson")}>
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </Card>
        </div>
      </section>
    </>
  );
}
