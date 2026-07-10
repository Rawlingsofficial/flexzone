import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategoryBySlug, getCategoriesByType } from "@/lib/data/categories";
import { getProductsByType } from "@/lib/data/products";
import { getCategoryFaqs } from "@/lib/data/faqs";
import { categoryMetaTitle, categoryMetaDescription } from "@/lib/seo/metadata";
import { CategoryLanding } from "@/components/category/CategoryLanding";

export const revalidate = 3600;

export async function generateStaticParams() {
  const categories = await getCategoriesByType("individual");
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = await getCategoryBySlug(slug, "individual");
  if (!category) return {};

  return {
    title: categoryMetaTitle(category),
    description: categoryMetaDescription(category),
    alternates: { canonical: `/products/${category.slug}` },
  };
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = await getCategoryBySlug(slug, "individual");
  if (!category) notFound();

  const [products, siblings, faqs] = await Promise.all([
    getProductsByType("individual", category.id),
    getCategoriesByType("individual"),
    getCategoryFaqs(category.id),
  ]);

  return (
    <CategoryLanding category={category} products={products} siblings={siblings} faqs={faqs} />
  );
}
