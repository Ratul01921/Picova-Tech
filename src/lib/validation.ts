import { z } from "zod";

export const contactInquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  company: z
    .string()
    .trim()
    .max(120, "Company name is too long.")
    .optional()
    .or(z.literal("")),
  service: z
    .string()
    .trim()
    .min(2, "Please select a service.")
    .max(80),
  virtualTeamPackage: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(z.literal("")),
  budget: z
    .string()
    .trim()
    .max(60)
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(12, "Please share a few details about your project (at least 12 characters).")
    .max(2500, "Message must be 2,500 characters or fewer."),
  // Honeypot anti-spam field — must remain empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInquiry = z.infer<typeof contactInquirySchema>;

export const reviewComposerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  project: z.string().trim().min(2, "Please specify the project.").max(120),
  rating: z.number().int().min(1).max(5),
  review: z.string().trim().min(10, "Please share a brief review (10+ characters).").max(1200),
});

export type ReviewComposerInput = z.infer<typeof reviewComposerSchema>;
