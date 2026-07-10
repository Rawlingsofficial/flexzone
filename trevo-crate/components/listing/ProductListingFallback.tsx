import type { ProductCardData } from "@/lib/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";

// Suspense fallback for <ProductListing>, which uses useSearchParams and so
// would otherwise be skipped entirely from the static/prerendered HTML (see
// Next's useSearchParams docs: the tree up to the nearest Suspense boundary
// is client-rendered only). This fallback ships the full unfiltered grid as
// real, crawlable server-rendered HTML — matching SEO.md's "canonical to
// the unfiltered page" — then React swaps in the interactive filtered
// version once client JS hydrates. Layout mirrors ProductListing's shell
// (sidebar width + control-row height) to avoid a layout shift on swap.
export function ProductListingFallback({ products }: { products: ProductCardData[] }) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:flex lg:items-start lg:gap-8">
      <div className="hidden w-64 shrink-0 lg:block" aria-hidden="true" />
      <div className="flex-1">
        <div className="mb-4 h-9" aria-hidden="true" />
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
