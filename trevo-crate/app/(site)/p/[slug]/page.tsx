import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getRelatedProducts,
  getAllProductSlugs,
} from "@/lib/data/products";
import { categoryHref } from "@/lib/data/categories";
import { getSiteSettings } from "@/lib/data/site-settings";
import { productMetaTitle, productMetaDescription } from "@/lib/seo/metadata";
import { productJsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Gallery } from "@/components/product/Gallery";
import { SpecTable } from "@/components/product/SpecTable";
import { ProfitCalculator } from "@/components/product/ProfitCalculator";
import { ActionPanel } from "@/components/product/ActionPanel";
import { Markdown } from "@/components/Markdown";
import { ProductGrid } from "@/components/product/ProductGrid";
import { conditionLabel } from "@/lib/product-condition";
import { formatCurrency } from "@/lib/format";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  return {
    title: productMetaTitle(product),
    description: productMetaDescription(product),
    alternates: { canonical: `/p/${product.slug}` },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [related, settings] = await Promise.all([
    getRelatedProducts(product.category_id, product.slug, 4),
    getSiteSettings(),
  ]);
  const listingHref = product.type === "pallet" ? "/pallets" : "/products";
  const listingLabel = product.type === "pallet" ? "Pallets" : "Shop";

  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: listingLabel, path: listingHref },
    ...(product.category
      ? [{ name: product.category.name, path: categoryHref({ ...product.category, type: product.type }) }]
      : []),
    { name: product.title },
  ];

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <JsonLd
        data={breadcrumbJsonLd(
          breadcrumbItems
            .filter((i): i is { name: string; path: string } => !!i.path)
            .map((i) => ({ name: i.name, path: i.path })),
        )}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <div className="mx-auto max-w-7xl px-6 py-8 lg:grid lg:grid-cols-3 lg:gap-10">
        <div className="lg:col-span-2">
          <div className="grid gap-8 sm:grid-cols-2">
            <Gallery images={product.images} title={product.title} />

            <div>
              {product.category && (
                <p className="font-body text-xs uppercase tracking-wide text-charcoal/70">
                  {product.category.name}
                </p>
              )}
              <h1 className="mt-1 font-heading text-2xl font-bold uppercase leading-tight text-ink sm:text-3xl">
                {product.title}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded bg-ink px-2 py-1 font-heading text-xs uppercase tracking-wide text-white">
                  {conditionLabel(product.condition)}
                </span>
                {product.brand && (
                  <span className="font-body text-sm text-charcoal">{product.brand}</span>
                )}
                <span className="font-body text-sm text-charcoal/60">SKU {product.sku}</span>
              </div>

              <div className="mt-5 flex flex-wrap items-end gap-3">
                <span className="font-heading text-3xl font-bold text-ink">
                  {formatCurrency(product.price)}
                </span>
                {product.retail_value && (
                  <span className="font-body text-lg text-charcoal/60 line-through">
                    {formatCurrency(product.retail_value)}
                  </span>
                )}
                {product.savings_pct != null && (
                  <span className="rounded-full bg-brand px-3 py-1 font-heading text-sm font-bold text-ink">
                    {Math.round(product.savings_pct)}% OFF
                  </span>
                )}
              </div>
              {product.estimated_profit && (
                <p className="mt-1 font-body text-sm text-charcoal">
                  Estimated profit: {formatCurrency(product.estimated_profit)}
                </p>
              )}

              {product.manifest_url && (
                <a
                  href={product.manifest_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-block rounded border border-ink px-5 py-2.5 font-heading text-sm font-bold uppercase tracking-wide text-ink hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Download Manifest
                </a>
              )}

              <div className="mt-6 rounded-lg border border-smoke p-4">
                <SpecTable product={product} />
              </div>
            </div>
          </div>

          <div className="mt-8">
            <ProfitCalculator price={product.price} retailValue={product.retail_value} />
          </div>

          {product.description_md && (
            <div className="mt-8">
              <h2 className="font-heading text-lg font-bold uppercase tracking-wide text-ink">
                Description
              </h2>
              <div className="mt-3">
                <Markdown>{product.description_md}</Markdown>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 lg:mt-0">
          <ActionPanel
            product={{
              id: product.id,
              slug: product.slug,
              title: product.title,
              sku: product.sku,
              price: product.price,
              type: product.type,
            }}
            whatsappNumber={settings.whatsapp}
          />
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-smoke bg-smoke/30">
          <div className="mx-auto max-w-7xl px-6 py-12">
            <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
              Related Products
            </h2>
            <div className="mt-6">
              <ProductGrid products={related} />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
