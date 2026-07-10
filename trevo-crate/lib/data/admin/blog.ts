import { requireAdmin } from "@/lib/auth/admin";

export async function listAdminBlogPosts() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("blog_posts")
    .select("id, slug, title, is_published, published_at, created_at")
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getAdminBlogPost(id: string) {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("blog_posts").select("*").eq("id", id).maybeSingle();
  return data;
}
