import { z } from "zod";

export const PRODUCT_TYPES = ["pallet", "individual"] as const;
export const PRODUCT_STATUSES = ["draft", "available", "reserved", "sold", "archived"] as const;
export const PRODUCT_CONDITIONS = [
  "new",
  "like_new",
  "open_box",
  "customer_returns",
  "shelf_pulls",
  "overstock",
  "salvage",
  "mixed",
] as const;

const optionalNumber = z.preprocess(
  (v) => (v === "" || v == null ? undefined : Number(v)),
  z.number().optional(),
);

const optionalString = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v ? v : undefined));

export const productSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers, and hyphens only"),
  type: z.enum(PRODUCT_TYPES),
  category_id: z.uuid("Choose a category"),
  title: z.string().trim().min(1, "Title is required").max(300),
  sku: z.string().trim().min(1, "SKU is required").max(100),
  description_md: optionalString,
  condition: z.enum(PRODUCT_CONDITIONS),
  brand: optionalString,
  status: z.enum(PRODUCT_STATUSES),
  retail_value: optionalNumber,
  price: z.coerce.number().positive("Price must be greater than 0"),
  estimated_profit: optionalNumber,
  estimated_item_count: optionalNumber,
  weight_lbs: optionalNumber,
  length_in: optionalNumber,
  width_in: optionalNumber,
  height_in: optionalNumber,
  shipping_notes: optionalString,
  pickup_available: z.preprocess((v) => v === "on" || v === "true", z.boolean()),
  quantity_available: optionalNumber,
  is_featured: z.preprocess((v) => v === "on" || v === "true", z.boolean()),
  video_url: optionalString,
  publish_at: optionalString,
  seo_title: optionalString,
  seo_description: optionalString,
});

export type ProductInput = z.infer<typeof productSchema>;
