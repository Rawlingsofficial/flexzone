"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { categorySchema } from "@/lib/validation/admin-category";
import { revalidateCategory } from "@/lib/revalidate";

export type CategoryFormState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

export async function saveCategory(
  categoryId: string | null,
  _prevState: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  const { supabase } = await requireAdmin();

  const parsed = categorySchema.safeParse(Object.fromEntries(formData.entries()));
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
    slug: data.slug,
    name: data.name,
    type: data.type,
    seo_title: data.seo_title ?? null,
    seo_description: data.seo_description ?? null,
    intro_md: data.intro_md ?? null,
    buying_guide_md: data.buying_guide_md ?? null,
    sort_order: data.sort_order,
    is_active: data.is_active,
  };

  let id = categoryId;
  const heroFile = formData.get("hero_image");

  if (id) {
    const { error } = await supabase.from("categories").update(row).eq("id", id);
    if (error) {
      return { status: "error", message: "Slug already in use, or save failed." };
    }
  } else {
    const { data: inserted, error } = await supabase.from("categories").insert(row).select("id").single();
    if (error || !inserted) {
      return { status: "error", message: "Slug already in use, or save failed." };
    }
    id = inserted.id;
  }

  if (heroFile instanceof File && heroFile.size > 0) {
    const ext = heroFile.name.split(".").pop() || "jpg";
    const path = `categories/${id}/hero-${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from("product-images")
      .upload(path, heroFile, { contentType: heroFile.type, upsert: true });
    if (!uploadError) {
      const { data: publicUrl } = supabase.storage.from("product-images").getPublicUrl(path);
      await supabase.from("categories").update({ hero_image_url: publicUrl.publicUrl }).eq("id", id);
    }
  }

  revalidateCategory(data.slug, data.type);
  redirect(`/admin/categories/${id}/edit?saved=1`);
}

export async function deleteCategory(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("categories").delete().eq("id", id);
  revalidateCategory();
  redirect("/admin/categories");
}

export async function setCategoryActive(id: string, isActive: boolean) {
  const { supabase } = await requireAdmin();
  await supabase.from("categories").update({ is_active: isActive }).eq("id", id);
  revalidateCategory();
}
