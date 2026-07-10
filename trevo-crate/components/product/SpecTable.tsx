import type { ProductDetail } from "@/lib/data/products";

function Row({ label, value }: { label: string; value: string | number | null | undefined }) {
  if (value == null || value === "") return null;
  return (
    <div className="flex justify-between border-b border-smoke py-2 last:border-b-0">
      <dt className="font-body text-sm text-charcoal">{label}</dt>
      <dd className="font-body text-sm font-medium text-ink">{value}</dd>
    </div>
  );
}

export function SpecTable({ product }: { product: ProductDetail }) {
  const dimensions =
    product.length_in && product.width_in && product.height_in
      ? `${product.length_in}" × ${product.width_in}" × ${product.height_in}"`
      : null;

  return (
    <dl>
      {product.type === "pallet" ? (
        <>
          <Row label="Estimated Item Count" value={product.estimated_item_count} />
          <Row label="Weight" value={product.weight_lbs ? `${product.weight_lbs} lbs` : null} />
          <Row label="Dimensions (L × W × H)" value={dimensions} />
          <Row label="Shipping Notes" value={product.shipping_notes} />
          <Row label="Pickup Available" value={product.pickup_available ? "Yes" : "No"} />
        </>
      ) : (
        <Row label="Quantity Available" value={product.quantity_available} />
      )}
    </dl>
  );
}
