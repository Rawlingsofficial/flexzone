import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";

export type ProductCardData = {
  slug: string;
  title: string;
  type: "pallet" | "individual";
  condition: string;
  status: string;
  brand: string | null;
  price: number;
  retail_value: number | null;
  savings_pct: number | null;
  created_at: string;
  category: { slug: string; name: string } | null;
  image: { url: string; alt: string } | null;
};

type ProductRow = {
  id: string;
  slug: string;
  title: string;
  type: "pallet" | "individual";
  condition: string;
  status: string;
  brand: string | null;
  price: number;
  retail_value: number | null;
  savings_pct: number | null;
  created_at: string;
  categories: { slug: string; name: string } | null;
};

const CARD_COLUMNS =
  "id, slug, title, type, condition, status, brand, price, retail_value, savings_pct, created_at, categories(slug, name)";

async function attachPrimaryImages(
  supabase: ReturnType<typeof createPublicClient>,
  rows: ProductRow[],
): Promise<ProductCardData[]> {
  if (rows.length === 0) return [];

  const { data: images } = await supabase
    .from("product_images")
    .select("product_id, url, alt")
    .eq("is_primary", true)
    .in(
      "product_id",
      rows.map((r) => r.id),
    );

  const imageByProduct = new Map(
    (images ?? []).map((img) => [img.product_id, { url: img.url, alt: img.alt }]),
  );

  return rows.map((r) => ({
    slug: r.slug,
    title: r.title,
    type: r.type,
    condition: r.condition,
    status: r.status,
    brand: r.brand,
    price: r.price,
    retail_value: r.retail_value,
    savings_pct: r.savings_pct,
    created_at: r.created_at,
    category: r.categories,
    image: imageByProduct.get(r.id) ?? null,
  }));
}

export async function getFeaturedProducts(
  type: "pallet" | "individual",
  limit = 6,
): Promise<ProductCardData[]> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("products")
    .select(CARD_COLUMNS)
    .eq("type", type)
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(limit);

  return attachPrimaryImages(supabase, (data ?? []) as unknown as ProductRow[]);
}

export async function getRecentProducts(limit = 8): Promise<ProductCardData[]> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("products")
    .select(CARD_COLUMNS)
    .order("created_at", { ascending: false })
    .limit(limit);

  return attachPrimaryImages(supabase, (data ?? []) as unknown as ProductRow[]);
}

// Listing/category pages fetch the full set and filter/sort client-side
// (see components/listing/ProductListing.tsx) so those routes stay static
// + ISR instead of forced-dynamic by server-side searchParams reads. Fine
// at this catalog size; revisit with server-side filtered queries + real
// pagination once the catalog is large enough for this to matter.
export async function getProductsByType(
  type: "pallet" | "individual",
  categoryId?: string,
  limit = 200,
): Promise<ProductCardData[]> {
  const supabase = createPublicClient();
  let query = supabase.from("products").select(CARD_COLUMNS).eq("type", type);
  if (categoryId) query = query.eq("category_id", categoryId);

  const { data } = await query.order("created_at", { ascending: false }).limit(limit);
  return attachPrimaryImages(supabase, (data ?? []) as unknown as ProductRow[]);
}

export type ProductDetail = ProductCardData & {
  id: string;
  sku: string;
  description_md: string | null;
  category_id: string;
  estimated_profit: number | null;
  estimated_item_count: number | null;
  weight_lbs: number | null;
  length_in: number | null;
  width_in: number | null;
  height_in: number | null;
  shipping_notes: string | null;
  pickup_available: boolean;
  manifest_url: string | null;
  quantity_available: number | null;
  video_url: string | null;
  seo_title: string | null;
  seo_description: string | null;
  images: { url: string; alt: string; is_primary: boolean }[];
};

export const getProductBySlug = cache(async function getProductBySlug(
  slug: string,
): Promise<ProductDetail | null> {
  const supabase = createPublicClient();
  const { data: product } = await supabase
    .from("products")
    .select(
      "id, slug, title, type, condition, status, brand, sku, price, retail_value, savings_pct, created_at, description_md, category_id, estimated_profit, estimated_item_count, weight_lbs, length_in, width_in, height_in, shipping_notes, pickup_available, manifest_url, quantity_available, video_url, seo_title, seo_description, categories(slug, name)",
    )
    .eq("slug", slug)
    .maybeSingle();

  if (!product) return null;

  const { data: images } = await supabase
    .from("product_images")
    .select("url, alt, is_primary")
    .eq("product_id", product.id)
    .order("sort_order", { ascending: true });

  const row = product as unknown as ProductRow & Omit<ProductDetail, keyof ProductCardData>;

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    type: row.type,
    condition: row.condition,
    status: row.status,
    brand: row.brand,
    sku: row.sku,
    price: row.price,
    retail_value: row.retail_value,
    savings_pct: row.savings_pct,
    created_at: row.created_at,
    category: row.categories,
    category_id: row.category_id,
    description_md: row.description_md,
    estimated_profit: row.estimated_profit,
    estimated_item_count: row.estimated_item_count,
    weight_lbs: row.weight_lbs,
    length_in: row.length_in,
    width_in: row.width_in,
    height_in: row.height_in,
    shipping_notes: row.shipping_notes,
    pickup_available: row.pickup_available,
    manifest_url: row.manifest_url,
    quantity_available: row.quantity_available,
    video_url: row.video_url,
    seo_title: row.seo_title,
    seo_description: row.seo_description,
    image: images?.find((i) => i.is_primary) ?? images?.[0] ?? null,
    images: images ?? [],
  };
});

export async function getAllProductSlugs(): Promise<string[]> {
  const supabase = createPublicClient();
  const { data } = await supabase.from("products").select("slug");
  return (data ?? []).map((p) => p.slug);
}

export async function getAllProductsForSitemap(): Promise<
  { slug: string; updated_at: string }[]
> {
  const supabase = createPublicClient();
  const { data } = await supabase.from("products").select("slug, updated_at");
  return data ?? [];
}

export async function getRelatedProducts(
  categoryId: string,
  excludeSlug: string,
  limit = 4,
): Promise<ProductCardData[]> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("products")
    .select(CARD_COLUMNS)
    .eq("category_id", categoryId)
    .neq("slug", excludeSlug)
    .order("created_at", { ascending: false })
    .limit(limit);

  return attachPrimaryImages(supabase, (data ?? []) as unknown as ProductRow[]);
}
