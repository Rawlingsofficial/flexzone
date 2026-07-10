import { Suspense } from "react";
import type { CategoryDetail } from "@/lib/data/categories";
import type { ProductCardData } from "@/lib/data/products";
import type { CategorySummary } from "@/lib/data/categories";
import type { Faq } from "@/lib/data/faqs";
import { categoryHref } from "@/lib/data/categories";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductListing } from "@/components/listing/ProductListing";
import { ProductListingFallback } from "@/components/listing/ProductListingFallback";
import { Markdown } from "@/components/Markdown";
import { CategoryFaqs } from "@/components/CategoryFaqs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, collectionPageJsonLd, faqPageJsonLd } from "@/lib/seo/jsonld";
import Link from "next/link";

export function CategoryLanding({
  category,
  products,
  siblings,
  faqs,
}: {
  category: CategoryDetail;
  products: ProductCardData[];
  siblings: CategorySummary[];
  faqs: Faq[];
}) {
  const listingHref = category.type === "pallet" ? "/pallets" : "/products";
  const listingLabel = category.type === "pallet" ? "Pallets" : "Shop";
  const otherSiblings = siblings.filter((s) => s.slug !== category.slug);

  return (
    <>
      <JsonLd data={collectionPageJsonLd(category, products)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: listingLabel, path: listingHref },
          { name: category.name, path: categoryHref(category) },
        ])}
      />
      {faqs.length > 0 && <JsonLd data={faqPageJsonLd(faqs)} />}

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: listingLabel, path: listingHref },
          { name: category.name },
        ]}
      />

      <div className="mx-auto max-w-7xl px-6 pt-6">
        <h1 className="font-heading text-3xl font-bold uppercase tracking-tight text-ink">
          {category.name}
        </h1>
        {category.intro_md && (
          <div className="mt-4 max-w-3xl">
            <Markdown>{category.intro_md}</Markdown>
          </div>
        )}
      </div>

      <Suspense fallback={<ProductListingFallback products={products} />}>
        <ProductListing products={products} />
      </Suspense>

      <div className="mx-auto max-w-7xl px-6 pb-16">
        {category.buying_guide_md && (
          <section className="mt-4 max-w-3xl border-t border-smoke pt-8">
            <h2 className="font-heading text-xl font-bold uppercase tracking-wide text-ink">
              Buying Guide
            </h2>
            <div className="mt-4">
              <Markdown>{category.buying_guide_md}</Markdown>
            </div>
          </section>
        )}

        <div className="max-w-3xl">
          <CategoryFaqs faqs={faqs} />
        </div>

        {otherSiblings.length > 0 && (
          <section className="mt-10 border-t border-smoke pt-8">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wide text-ink">
              Related Categories
            </h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {otherSiblings.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={categoryHref(s)}
                    className="rounded-full border border-charcoal/30 px-4 py-1.5 font-body text-sm text-charcoal hover:border-ink hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
