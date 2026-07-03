/**
 * FORM VALIDATION SCHEMAS — Zod + React Hook Form.
 * Each schema doubles as the TypeScript type for its form.
 */
import { z } from "zod";

export const membershipSchema = z.object({
  fullName: z.string().min(3, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(7, "Enter a valid phone number"),
  country: z.string().min(2, "Enter your country"),
  city: z.string().min(2, "Enter your city"),
  dateOfBirth: z.string().min(1, "Select your date of birth"),
  occupation: z.string().min(2, "Tell us what you do"),
  motivation: z
    .string()
    .min(20, "Tell us a little more (at least 20 characters)")
    .max(1000, "Please keep it under 1000 characters"),
  hearAbout: z.string().min(1, "Select an option"),
  agreeTerms: z.boolean().refine((v) => v, "You must agree to continue"),
});
export type MembershipFormValues = z.infer<typeof membershipSchema>;

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(1, "Select a subject"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});
export type ContactFormValues = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});
export type NewsletterFormValues = z.infer<typeof newsletterSchema>;
