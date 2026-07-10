import type { Metadata } from "next";
import { Suspense } from "react";
import { getProductsByType } from "@/lib/data/products";
import { getCategoriesByType } from "@/lib/data/categories";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductListing } from "@/components/listing/ProductListing";
import { ProductListingFallback } from "@/components/listing/ProductListingFallback";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Liquidation Pallets for Sale",
  description:
    "Browse all liquidation pallets — Amazon returns, electronics, and more. Manifests available, nationwide shipping.",
  alternates: { canonical: "/pallets" },
};

export default async function PalletsPage() {
  const [products, categories] = await Promise.all([
    getProductsByType("pallet"),
    getCategoriesByType("pallet"),
  ]);

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Pallets" }]} />
      <div className="mx-auto max-w-7xl px-6 pt-6">
        <h1 className="font-heading text-3xl font-bold uppercase tracking-tight text-ink">
          Liquidation Pallets
        </h1>
      </div>
      <Suspense fallback={<ProductListingFallback products={products} />}>
        <ProductListing products={products} categoryOptions={categories} />
      </Suspense>
    </>
  );
}
