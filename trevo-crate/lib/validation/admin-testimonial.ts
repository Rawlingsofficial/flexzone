import { z } from "zod";

const optionalString = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : undefined));

export const testimonialSchema = z.object({
  author_name: z.string().trim().min(1, "Name is required").max(200),
  author_company: optionalString,
  quote: z.string().trim().min(1, "Quote is required").max(1000),
  rating: z.coerce.number().int().min(1).max(5).optional(),
  sort_order: z.coerce.number().int().default(0),
  is_active: z.preprocess((v) => v === "on" || v === "true", z.boolean()),
});

export type TestimonialInput = z.infer<typeof testimonialSchema>;
