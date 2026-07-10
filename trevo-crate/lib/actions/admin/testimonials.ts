"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";
import { testimonialSchema } from "@/lib/validation/admin-testimonial";
import { revalidateTestimonials } from "@/lib/revalidate";

export type TestimonialFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string>;
};

export async function saveTestimonial(
  testimonialId: string | null,
  _prevState: TestimonialFormState,
  formData: FormData,
): Promise<TestimonialFormState> {
  const { supabase } = await requireAdmin();

  const parsed = testimonialSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]?.toString();
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Please fix the errors below.", fieldErrors };
  }

  const data = parsed.data;
  const row = {
    author_name: data.author_name,
    author_company: data.author_company ?? null,
    quote: data.quote,
    rating: data.rating ?? null,
    sort_order: data.sort_order,
    is_active: data.is_active,
  };

  const query = testimonialId
    ? supabase.from("testimonials").update(row).eq("id", testimonialId)
    : supabase.from("testimonials").insert(row);

  const { error } = await query;
  if (error) return { status: "error", message: "Failed to save testimonial." };

  revalidatePath("/admin/testimonials");
  revalidateTestimonials();
  return { status: "success" };
}

export async function deleteTestimonial(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("testimonials").delete().eq("id", id);
  revalidatePath("/admin/testimonials");
  revalidateTestimonials();
}
