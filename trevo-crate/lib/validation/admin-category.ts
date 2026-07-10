import { z } from "zod";

const optionalString = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : undefined));

export const categorySchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers, and hyphens only"),
  name: z.string().trim().min(1, "Name is required").max(200),
  type: z.enum(["pallet", "individual"]),
  seo_title: optionalString,
  seo_description: optionalString,
  intro_md: optionalString,
  buying_guide_md: optionalString,
  sort_order: z.coerce.number().int().default(0),
  is_active: z.preprocess((v) => v === "on" || v === "true", z.boolean()),
});

export type CategoryInput = z.infer<typeof categorySchema>;
