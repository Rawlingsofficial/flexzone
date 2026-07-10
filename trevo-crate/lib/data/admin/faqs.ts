import { requireAdmin } from "@/lib/auth/admin";
import type { Faq } from "@/components/admin/FaqsManager";

export async function listAdminFaqs(): Promise<Faq[]> {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("faqs")
    .select("id, question, answer_md, category_id, sort_order, is_active, categories(name)")
    .order("sort_order", { ascending: true });
  return (data ?? []) as unknown as Faq[];
}
