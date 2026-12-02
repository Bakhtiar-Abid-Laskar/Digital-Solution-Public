import { z } from "zod";

export const indianPhoneRegex = /^(?:\+91[\-\s]?|0)?[6-9]\d{9}$/;

export const quoteServiceOptions = [
  "Computer & Laptop Sales & Service",
  "CCTV Sales & Service",
  "Biometric Sales & Service",
  "Networking Service",
  "IT Products Sales & Service",
  "AMC & On-site Support",
  "Other",
] as const;

export const contactSubjectOptions = [
  "General Enquiry",
  "Computer & Laptop Sales & Service",
  "CCTV Sales & Service",
  "Biometric Sales & Service",
  "Networking Service",
  "IT Products Sales & Service",
  "AMC & On-site Support",
] as const;

export const quoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(60, "Name must be 60 characters or fewer."),
  phone: z.string().trim().regex(indianPhoneRegex, "Enter a valid 10-digit Indian mobile number."),
  email: z.string().trim().email("Enter a valid email address.").optional().or(z.literal("")),
  service: z.enum(quoteServiceOptions, {
    required_error: "Please select a service.",
  }),
  details: z
    .string()
    .trim()
    .max(800, "Details must be 800 characters or fewer.")
    .optional()
    .or(z.literal("")),
  preferredContact: z.enum(["Call", "WhatsApp"]),
  companyWebsite: z.string().max(0, "Invalid submission.").optional().or(z.literal("")),
  turnstileToken: z.string().min(1, "Please complete the verification check."),
});

export type QuoteFormValues = z.infer<typeof quoteSchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(60, "Name must be 60 characters or fewer."),
  phone: z.string().trim().regex(indianPhoneRegex, "Enter a valid 10-digit Indian mobile number."),
  email: z.string().trim().email("Enter a valid email address.").optional().or(z.literal("")),
  subject: z.enum(contactSubjectOptions, {
    required_error: "Please select a subject.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(1000, "Message must be 1000 characters or fewer."),
  companyWebsite: z.string().max(0, "Invalid submission.").optional().or(z.literal("")),
  turnstileToken: z.string().min(1, "Please complete the verification check."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
