import type { ProductDetail } from "@/lib/data/products";
import type { CategoryDetail } from "@/lib/data/categories";
import { conditionLabel } from "@/lib/product-condition";
import { formatCurrency } from "@/lib/format";

// Auto-generate fallbacks per SEO.md when seo_title/seo_description are
// null in the DB. Admin-entered overrides always win.
export function productMetaTitle(product: ProductDetail): string {
  if (product.seo_title) return product.seo_title;
  const price = formatCurrency(product.price);
  const retail = product.retail_value ? ` (MSRP ${formatCurrency(product.retail_value)})` : "";
  return `${product.title} — ${conditionLabel(product.condition)} | ${price}${retail} | Trevo Crate`;
}

export function productMetaDescription(product: ProductDetail): string {
  if (product.seo_description) return product.seo_description;
  const condition = conditionLabel(product.condition);
  const category = product.category?.name ?? "inventory";
  const price = formatCurrency(product.price);

  if (product.type === "pallet") {
    const items = product.estimated_item_count
      ? `${product.estimated_item_count} items, `
      : "";
    const retail = product.retail_value
      ? `${formatCurrency(product.retail_value)} retail value for ${price}`
      : price;
    return `${condition} ${category} pallet. ${items}${retail}. Manifest available. Request a quote today.`;
  }

  const retail = product.retail_value
    ? `${formatCurrency(product.retail_value)} retail value for ${price}`
    : price;
  return `${condition} ${category}. ${retail}. Request this item today.`;
}

export function categoryMetaTitle(category: CategoryDetail): string {
  return category.seo_title ?? `${category.name} for Sale — Wholesale & Liquidation | Trevo Crate`;
}

export function categoryMetaDescription(category: CategoryDetail): string {
  return (
    category.seo_description ??
    `Shop ${category.name} at wholesale liquidation prices. Manifests available, nationwide shipping.`
  );
}
