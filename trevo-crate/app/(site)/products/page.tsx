import type { Metadata } from "next";
import { Suspense } from "react";
import { getProductsByType } from "@/lib/data/products";
import { getCategoriesByType } from "@/lib/data/categories";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductListing } from "@/components/listing/ProductListing";
import { ProductListingFallback } from "@/components/listing/ProductListingFallback";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Discount Individual Products for Sale",
  description:
    "Browse individually inspected electronics and more at wholesale liquidation prices — open box, like-new, and customer returns.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getProductsByType("individual"),
    getCategoriesByType("individual"),
  ]);

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Shop" }]} />
      <div className="mx-auto max-w-7xl px-6 pt-6">
        <h1 className="font-heading text-3xl font-bold uppercase tracking-tight text-ink">
          Individual Products
        </h1>
      </div>
      <Suspense fallback={<ProductListingFallback products={products} />}>
        <ProductListing products={products} categoryOptions={categories} />
      </Suspense>
    </>
  );
}
