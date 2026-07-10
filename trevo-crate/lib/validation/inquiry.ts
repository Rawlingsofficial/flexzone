import { z } from "zod";

export const INQUIRY_TYPES = [
  "request_pallet",
  "reserve_item",
  "freight_quote",
  "question",
  "contact_sales",
  "general",
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const inquirySchema = z.object({
  type: z.enum(INQUIRY_TYPES),
  name: z.string().trim().min(1, "Name is required").max(200),
  email: z.email("Enter a valid email address").max(320),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  company: z.string().trim().max(200).optional().or(z.literal("")),
  destination_zip: z.string().trim().max(20).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  product_id: z.uuid().optional().or(z.literal("")),
  product_snapshot: z.string().optional().or(z.literal("")),
  source_page: z.string().trim().max(500).optional().or(z.literal("")),
  // Honeypot: real users never see or fill this field.
  website: z.string().max(0).optional().or(z.literal("")),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
