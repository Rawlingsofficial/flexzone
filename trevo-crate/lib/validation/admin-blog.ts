import { z } from "zod";

const optionalString = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : undefined));

export const blogPostSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers, and hyphens only"),
  title: z.string().trim().min(1, "Title is required").max(300),
  excerpt: optionalString,
  content_md: z.string().trim().min(1, "Content is required"),
  seo_title: optionalString,
  seo_description: optionalString,
  is_published: z.preprocess((v) => v === "on" || v === "true", z.boolean()),
});

export type BlogPostInput = z.infer<typeof blogPostSchema>;
