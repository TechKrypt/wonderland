/**
 * NewsletterForm — email capture posting to the newsletter
 * Google Apps Script endpoint. Reusable (footer + sections).
 */
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { newsletterSchema, type NewsletterFormValues } from "@/forms/schemas";
import { submitForm } from "@/services/formService";
import { FORM_ENDPOINTS } from "@/constants/site";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormValues>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = async (values: NewsletterFormValues) => {
    const result = await submitForm(FORM_ENDPOINTS.newsletter, { form: "newsletter", ...values });
    setStatus(result);
    if (result.ok) reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={cn("flex gap-3", compact ? "flex-col sm:flex-row" : "flex-col sm:flex-row")}>
        <div className="flex-1">
          <label htmlFor={compact ? "newsletter-footer" : "newsletter-main"} className="sr-only">
            Email address
          </label>
          <Input
            id={compact ? "newsletter-footer" : "newsletter-main"}
            type="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && <p className="mt-1.5 text-xs text-crimson">{errors.email.message}</p>}
        </div>
        <Button type="submit" disabled={isSubmitting} className="shrink-0">
          {isSubmitting ? <Loader2 aria-hidden className="animate-spin" /> : <Send aria-hidden />}
          Subscribe
        </Button>
      </div>
      {status && (
        <p
          role="status"
          className={cn("mt-3 text-sm", status.ok ? "text-success" : "text-crimson")}
        >
          {status.message}
        </p>
      )}
    </form>
  );
}
