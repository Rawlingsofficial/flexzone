import { requireAdmin } from "@/lib/auth/admin";

export async function listAdminTestimonials() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("testimonials")
    .select("id, author_name, author_company, quote, rating, sort_order, is_active")
    .order("sort_order", { ascending: true });
  return data ?? [];
}
