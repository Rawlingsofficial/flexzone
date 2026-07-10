import { requireAdmin } from "@/lib/auth/admin";

export async function listAllCategories() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("categories")
    .select("id, slug, name, type, is_active, sort_order")
    .order("type", { ascending: true })
    .order("sort_order", { ascending: true });
  return data ?? [];
}

export async function getAdminCategory(id: string) {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("categories").select("*").eq("id", id).maybeSingle();
  return data;
}
