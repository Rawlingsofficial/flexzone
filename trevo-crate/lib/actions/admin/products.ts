"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { productSchema } from "@/lib/validation/admin-product";
import { revalidateProduct } from "@/lib/revalidate";

export type ProductFormState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

async function getCategoryMeta(supabase: Awaited<ReturnType<typeof requireAdmin>>["supabase"], categoryId: string) {
  const { data } = await supabase
    .from("categories")
    .select("slug, type")
    .eq("id", categoryId)
    .maybeSingle();
  return data;
}

export async function saveProduct(
  productId: string | null,
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  const { supabase } = await requireAdmin();

  const parsed = productSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]?.toString();
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Please fix the errors below.", fieldErrors };
  }

  const data = parsed.data;
  const productRow = {
    slug: data.slug,
    type: data.type,
    category_id: data.category_id,
    title: data.title,
    sku: data.sku,
    description_md: data.description_md ?? null,
    condition: data.condition,
    brand: data.brand ?? null,
    status: data.status,
    retail_value: data.retail_value ?? null,
    price: data.price,
    estimated_profit: data.estimated_profit ?? null,
    estimated_item_count: data.estimated_item_count ?? null,
    weight_lbs: data.weight_lbs ?? null,
    length_in: data.length_in ?? null,
    width_in: data.width_in ?? null,
    height_in: data.height_in ?? null,
    shipping_notes: data.shipping_notes ?? null,
    pickup_available: data.pickup_available,
    quantity_available: data.quantity_available ?? null,
    is_featured: data.is_featured,
    video_url: data.video_url ?? null,
    publish_at: data.publish_at || null,
    seo_title: data.seo_title ?? null,
    seo_description: data.seo_description ?? null,
  };

  let id = productId;
  if (id) {
    const { error } = await supabase.from("products").update(productRow).eq("id", id);
    if (error) {
      return {
        status: "error",
        message: error.code === "23505" ? "Slug or SKU already in use." : "Failed to save product.",
      };
    }
  } else {
    const { data: inserted, error } = await supabase
      .from("products")
      .insert(productRow)
      .select("id")
      .single();
    if (error || !inserted) {
      return {
        status: "error",
        message: error?.code === "23505" ? "Slug or SKU already in use." : "Failed to save product.",
      };
    }
    id = inserted.id;
  }

  // --- Images ---
  const deleteIds = formData.getAll("delete_image_ids").map(String).filter(Boolean);
  if (deleteIds.length > 0) {
    const { data: toDelete } = await supabase
      .from("product_images")
      .select("id, url")
      .in("id", deleteIds);
    for (const img of toDelete ?? []) {
      const path = img.url.split("/product-images/")[1];
      if (path) await supabase.storage.from("product-images").remove([path]);
    }
    await supabase.from("product_images").delete().in("id", deleteIds);
  }

  const existingIds = formData.getAll("existing_image_ids").map(String);
  for (let i = 0; i < existingIds.length; i++) {
    const imgId = existingIds[i];
    const alt = String(formData.get(`alt_${imgId}`) ?? "").trim();
    await supabase
      .from("product_images")
      .update({ alt: alt || data.title, sort_order: i })
      .eq("id", imgId);
  }

  const newFiles = formData.getAll("new_images").filter((f): f is File => f instanceof File && f.size > 0);
  const newAlts = formData.getAll("new_image_alts").map(String);
  let sortOrder = existingIds.length;
  for (let i = 0; i < newFiles.length; i++) {
    const file = newFiles[i];
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${id}/${Date.now()}-${i}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from("product-images")
      .upload(path, file, { contentType: file.type, upsert: false });
    if (uploadError) continue;

    const { data: publicUrl } = supabase.storage.from("product-images").getPublicUrl(path);
    await supabase.from("product_images").insert({
      product_id: id,
      url: publicUrl.publicUrl,
      alt: newAlts[i]?.trim() || data.title,
      sort_order: sortOrder++,
      is_primary: false,
    });
  }

  const primaryImageId = String(formData.get("primary_image_id") ?? "");
  if (primaryImageId) {
    await supabase.from("product_images").update({ is_primary: false }).eq("product_id", id);
    await supabase.from("product_images").update({ is_primary: true }).eq("id", primaryImageId);
  }

  // --- Manifest PDF ---
  const manifestFile = formData.get("manifest_file");
  if (manifestFile instanceof File && manifestFile.size > 0) {
    const path = `${id}/manifest-${Date.now()}.pdf`;
    const { error: uploadError } = await supabase.storage
      .from("manifests")
      .upload(path, manifestFile, { contentType: "application/pdf", upsert: false });
    if (!uploadError) {
      const { data: publicUrl } = supabase.storage.from("manifests").getPublicUrl(path);
      await supabase.from("products").update({ manifest_url: publicUrl.publicUrl }).eq("id", id);
    }
  }

  const category = await getCategoryMeta(supabase, data.category_id);
  revalidateProduct(data.slug, category?.slug, category?.type);
  redirect(`/admin/products/${id}/edit?saved=1`);
}

export async function deleteProduct(id: string, slug: string) {
  const { supabase } = await requireAdmin();

  const { data: images } = await supabase.from("product_images").select("url").eq("product_id", id);
  for (const img of images ?? []) {
    const path = img.url.split("/product-images/")[1];
    if (path) await supabase.storage.from("product-images").remove([path]);
  }

  await supabase.from("products").delete().eq("id", id);
  revalidateProduct(slug);
  redirect("/admin/products");
}

export async function setProductStatus(id: string, slug: string, status: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("products").update({ status }).eq("id", id);
  revalidateProduct(slug);
}

export async function duplicateProduct(id: string) {
  const { supabase } = await requireAdmin();

  const { data: product } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
  if (!product) return;

  const suffix = Date.now().toString().slice(-6);
  const {
    id: _id,
    created_at: _createdAt,
    updated_at: _updatedAt,
    fts: _fts,
    savings_pct: _savingsPct,
    ...rest
  } = product;
  void _id;
  void _createdAt;
  void _updatedAt;
  void _fts;
  void _savingsPct;

  const { data: inserted } = await supabase
    .from("products")
    .insert({
      ...rest,
      slug: `${product.slug}-copy-${suffix}`,
      sku: `${product.sku}-COPY-${suffix}`,
      title: `${product.title} (Copy)`,
      status: "draft",
    })
    .select("id")
    .single();

  if (inserted) {
    const { data: images } = await supabase
      .from("product_images")
      .select("url, alt, sort_order, is_primary")
      .eq("product_id", id);
    if (images && images.length > 0) {
      await supabase
        .from("product_images")
        .insert(images.map((img) => ({ ...img, product_id: inserted.id })));
    }
  }

  revalidateProduct();
  redirect(`/admin/products/${inserted?.id}/edit`);
}
