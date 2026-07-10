import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";

export type CategorySummary = {
  slug: string;
  name: string;
  type: "pallet" | "individual";
};

export function categoryHref(category: CategorySummary) {
  return category.type === "pallet"
    ? `/pallets/${category.slug}`
    : `/products/${category.slug}`;
}

export async function getActiveCategories(): Promise<CategorySummary[]> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("categories")
    .select("slug, name, type")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  return data ?? [];
}

export type CategoryWithCount = CategorySummary & {
  heroImageUrl: string | null;
  productCount: number;
};

export async function getCategoriesWithCounts(): Promise<CategoryWithCount[]> {
  const supabase = createPublicClient();
  const [{ data: categories }, { data: products }] = await Promise.all([
    supabase
      .from("categories")
      .select("slug, name, type, hero_image_url")
      .eq("is_active", true)
      .order("sort_order", { ascending: true }),
    // RLS already scopes this to publicly visible products.
    supabase.from("products").select("category_id, categories!inner(slug)"),
  ]);

  const counts = new Map<string, number>();
  for (const row of products ?? []) {
    const slug = (row as unknown as { categories: { slug: string } }).categories.slug;
    counts.set(slug, (counts.get(slug) ?? 0) + 1);
  }

  return (categories ?? []).map((c) => ({
    slug: c.slug,
    name: c.name,
    type: c.type,
    heroImageUrl: c.hero_image_url,
    productCount: counts.get(c.slug) ?? 0,
  }));
}

export type CategoryDetail = {
  id: string;
  slug: string;
  name: string;
  type: "pallet" | "individual";
  seo_title: string | null;
  seo_description: string | null;
  intro_md: string | null;
  buying_guide_md: string | null;
  hero_image_url: string | null;
};

export const getCategoryBySlug = cache(async function getCategoryBySlug(
  slug: string,
  type: "pallet" | "individual",
): Promise<CategoryDetail | null> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("categories")
    .select(
      "id, slug, name, type, seo_title, seo_description, intro_md, buying_guide_md, hero_image_url",
    )
    .eq("slug", slug)
    .eq("type", type)
    .eq("is_active", true)
    .maybeSingle();

  return data;
});

export async function getCategoriesByType(
  type: "pallet" | "individual",
): Promise<CategorySummary[]> {
  const categories = await getActiveCategories();
  return categories.filter((c) => c.type === type);
}

export async function getCategoriesForSitemap(): Promise<
  (CategorySummary & { updated_at: string })[]
> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("categories")
    .select("slug, name, type, updated_at")
    .eq("is_active", true);

  return data ?? [];
}
