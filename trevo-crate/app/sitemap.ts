import type { MetadataRoute } from "next";
import { getAllProductsForSitemap } from "@/lib/data/products";
import { getCategoriesForSitemap, categoryHref } from "@/lib/data/categories";
import { getAllPostsForSitemap } from "@/lib/data/blog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://trevocrate.com";

const STATIC_PAGES: { path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }[] = [
  { path: "/", changeFrequency: "daily", priority: 1 },
  { path: "/pallets", changeFrequency: "daily", priority: 0.9 },
  { path: "/products", changeFrequency: "daily", priority: 0.9 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/tools", changeFrequency: "monthly", priority: 0.6 },
  { path: "/tools/profit-calculator", changeFrequency: "monthly", priority: 0.6 },
  { path: "/tools/savings-calculator", changeFrequency: "monthly", priority: 0.6 },
  { path: "/tools/roi-calculator", changeFrequency: "monthly", priority: 0.6 },
  { path: "/tools/margin-calculator", changeFrequency: "monthly", priority: 0.6 },
  { path: "/tools/freight-estimator", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.4 },
  { path: "/request-quote", changeFrequency: "yearly", priority: 0.5 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products, posts] = await Promise.all([
    getCategoriesForSitemap(),
    getAllProductsForSitemap(),
    getAllPostsForSitemap(),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => ({
    url: `${siteUrl}${page.path}`,
    lastModified: new Date(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const categoryEntries: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${siteUrl}${categoryHref(category)}`,
    lastModified: new Date(category.updated_at),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const productEntries: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/p/${product.slug}`,
    lastModified: new Date(product.updated_at),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated_at),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...categoryEntries, ...productEntries, ...blogEntries];
}
