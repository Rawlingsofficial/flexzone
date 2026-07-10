import Link from "next/link";
import type { ProductCardData } from "@/lib/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";

export function ProductSection({
  title,
  viewAllHref,
  products,
  tone = "light",
}: {
  title: string;
  viewAllHref: string;
  products: ProductCardData[];
  tone?: "light" | "dark";
}) {
  if (products.length === 0) return null;

  return (
    <section className={tone === "dark" ? "bg-smoke" : "bg-white"}>
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-ink">
            {title}
          </h2>
          <Link
            href={viewAllHref}
            className="font-heading text-sm font-bold uppercase tracking-wide text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            View All &rarr;
          </Link>
        </div>
        <div className="mt-8">
          <ProductGrid products={products} />
        </div>
      </div>
    </section>
  );
}
