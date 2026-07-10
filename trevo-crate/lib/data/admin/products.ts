import { requireAdmin } from "@/lib/auth/admin";

export type AdminProductRow = {
  id: string;
  slug: string;
  title: string;
  sku: string;
  type: "pallet" | "individual";
  status: string;
  condition: string;
  price: number;
  is_featured: boolean;
  category_id: string;
  categories: { name: string } | null;
  created_at: string;
};

export async function listAdminProducts(filters: {
  search?: string;
  status?: string;
  type?: string;
  categoryId?: string;
}): Promise<AdminProductRow[]> {
  const { supabase } = await requireAdmin();

  let query = supabase
    .from("products")
    .select(
      "id, slug, title, sku, type, status, condition, price, is_featured, category_id, categories(name), created_at",
    )
    .order("created_at", { ascending: false });

  if (filters.type) query = query.eq("type", filters.type);
  if (filters.status) query = query.eq("status", filters.status);
  if (filters.categoryId) query = query.eq("category_id", filters.categoryId);
  if (filters.search) {
    const term = filters.search.replace(/[%,()]/g, "").trim();
    if (term) query = query.or(`title.ilike.%${term}%,sku.ilike.%${term}%`);
  }

  const { data } = await query;
  return (data ?? []) as unknown as AdminProductRow[];
}

export async function getAdminProduct(id: string) {
  const { supabase } = await requireAdmin();

  const { data: product } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
  if (!product) return null;

  const { data: images } = await supabase
    .from("product_images")
    .select("id, url, alt, sort_order, is_primary")
    .eq("product_id", id)
    .order("sort_order", { ascending: true });

  return { ...product, images: images ?? [] };
}
