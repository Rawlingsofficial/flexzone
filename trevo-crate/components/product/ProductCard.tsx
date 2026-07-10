import Link from "next/link";
import Image from "next/image";
import type { ProductCardData } from "@/lib/data/products";
import { conditionLabel, statusRibbonLabel, ctaLabel } from "@/lib/product-condition";
import { formatCurrency } from "@/lib/format";

export function ProductCard({ product }: { product: ProductCardData }) {
  const ribbon = statusRibbonLabel(product.status);

  return (
    <Link
      href={`/p/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-smoke bg-white transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-smoke">
        {product.image && (
          <Image
            src={product.image.url}
            alt={product.image.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
        <span className="absolute left-2 top-2 rounded bg-ink/85 px-2 py-1 font-heading text-xs uppercase tracking-wide text-white">
          {conditionLabel(product.condition)}
        </span>
        {ribbon && (
          <span className="absolute right-2 top-2 rounded bg-charcoal px-2 py-1 font-heading text-xs uppercase tracking-wide text-white">
            {ribbon}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        {product.category && (
          <p className="font-body text-xs uppercase tracking-wide text-charcoal/70">
            {product.category.name}
          </p>
        )}
        <h3 className="line-clamp-2 font-heading text-base font-semibold uppercase leading-tight text-ink">
          {product.title}
        </h3>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <span className="font-heading text-lg font-bold text-ink">
            {formatCurrency(product.price)}
          </span>
          {product.retail_value && (
            <span className="font-body text-sm text-charcoal/60 line-through">
              {formatCurrency(product.retail_value)}
            </span>
          )}
          {product.savings_pct != null && (
            <span className="rounded-full bg-brand px-2 py-0.5 font-heading text-xs font-bold text-ink">
              {Math.round(product.savings_pct)}% OFF
            </span>
          )}
        </div>

        <span className="font-heading text-sm font-bold uppercase tracking-wide text-ink group-hover:text-brand">
          {ctaLabel(product.type)} &rarr;
        </span>
      </div>
    </Link>
  );
}
