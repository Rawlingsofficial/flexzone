import { createPublicClient } from "@/lib/supabase/public";

export type Faq = {
  question: string;
  answer_md: string;
};

export async function getCategoryFaqs(categoryId: string): Promise<Faq[]> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("faqs")
    .select("question, answer_md")
    .eq("category_id", categoryId)
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  return data ?? [];
}
