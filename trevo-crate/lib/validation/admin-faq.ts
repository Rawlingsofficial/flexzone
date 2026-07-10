import { z } from "zod";

export const faqSchema = z.object({
  question: z.string().trim().min(1, "Question is required").max(300),
  answer_md: z.string().trim().min(1, "Answer is required"),
  category_id: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : undefined)),
  sort_order: z.coerce.number().int().default(0),
  is_active: z.preprocess((v) => v === "on" || v === "true", z.boolean()),
});

export type FaqInput = z.infer<typeof faqSchema>;
