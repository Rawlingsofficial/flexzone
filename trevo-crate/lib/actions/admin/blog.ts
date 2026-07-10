"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { blogPostSchema } from "@/lib/validation/admin-blog";
import { revalidateBlog } from "@/lib/revalidate";

export type BlogFormState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

export async function saveBlogPost(
  postId: string | null,
  _prevState: BlogFormState,
  formData: FormData,
): Promise<BlogFormState> {
  const { supabase } = await requireAdmin();

  const parsed = blogPostSchema.safeParse(Object.fromEntries(formData.entries()));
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
    title: data.title,
    excerpt: data.excerpt ?? null,
    content_md: data.content_md,
    seo_title: data.seo_title ?? null,
    seo_description: data.seo_description ?? null,
    is_published: data.is_published,
    published_at: data.is_published ? new Date().toISOString() : null,
  };

  let id = postId;
  const coverFile = formData.get("cover_image");

  if (id) {
    // Keep original published_at if already published.
    const { data: existing } = await supabase
      .from("blog_posts")
      .select("published_at")
      .eq("id", id)
      .maybeSingle();
    if (existing?.published_at && data.is_published) row.published_at = existing.published_at;

    const { error } = await supabase.from("blog_posts").update(row).eq("id", id);
    if (error) return { status: "error", message: "Slug already in use, or save failed." };
  } else {
    const { data: inserted, error } = await supabase.from("blog_posts").insert(row).select("id").single();
    if (error || !inserted) return { status: "error", message: "Slug already in use, or save failed." };
    id = inserted.id;
  }

  if (coverFile instanceof File && coverFile.size > 0) {
    const ext = coverFile.name.split(".").pop() || "jpg";
    const path = `${id}/cover-${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from("blog-images")
      .upload(path, coverFile, { contentType: coverFile.type, upsert: true });
    if (!uploadError) {
      const { data: publicUrl } = supabase.storage.from("blog-images").getPublicUrl(path);
      await supabase.from("blog_posts").update({ cover_image_url: publicUrl.publicUrl }).eq("id", id);
    }
  }

  revalidateBlog(data.slug);
  redirect(`/admin/blog/${id}/edit?saved=1`);
}

export async function deleteBlogPost(id: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("blog_posts").delete().eq("id", id);
  revalidateBlog();
  redirect("/admin/blog");
}
