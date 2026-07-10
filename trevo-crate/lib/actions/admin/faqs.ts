"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";
import { faqSchema } from "@/lib/validation/admin-faq";
import { revalidateFaqs } from "@/lib/revalidate";

export type FaqFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string>;
};

export async function saveFaq(
  faqId: string | null,
  _prevState: FaqFormState,
  formData: FormData,
): Promise<FaqFormState> {
  const { supabase } = await requireAdmin();

  const parsed = faqSchema.safeParse(Object.fromEntries(formData.entries()));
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
    question: data.question,
    answer_md: data.answer_md,
    category_id: data.category_id ?? null,
    sort_order: data.sort_order,
    is_active: data.is_active,
  };

  const query = faqId
    ? supabase.from("faqs").update(row).eq("id", faqId)
    : supabase.from("faqs").insert(row);

  const { error } = await query;
  if (error) return { status: "error", message: "Failed to save FAQ." };

  revalidatePath("/admin/faqs");
  revalidateFaqs();
  return { status: "success" };
}

export async function deleteFaq(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("faqs").delete().eq("id", id);
  revalidatePath("/admin/faqs");
  revalidateFaqs();
}
