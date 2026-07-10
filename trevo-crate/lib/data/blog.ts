import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";

export type BlogPostSummary = {
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  published_at: string | null;
};

export async function getPublishedPosts(): Promise<BlogPostSummary[]> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("slug, title, excerpt, cover_image_url, published_at")
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  return data ?? [];
}

export type BlogPost = BlogPostSummary & {
  content_md: string;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
};

export const getPostBySlug = cache(async function getPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("blog_posts")
    .select(
      "slug, title, excerpt, content_md, cover_image_url, published_at, seo_title, seo_description, created_at",
    )
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  return data;
});

export async function getAllPublishedSlugs(): Promise<string[]> {
  const supabase = createPublicClient();
  const { data } = await supabase.from("blog_posts").select("slug").eq("is_published", true);
  return (data ?? []).map((p) => p.slug);
}

export async function getAllPostsForSitemap(): Promise<
  { slug: string; updated_at: string }[]
> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("slug, updated_at")
    .eq("is_published", true);
  return data ?? [];
}
