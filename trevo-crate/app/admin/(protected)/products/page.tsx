import Link from "next/link";
import { listAdminProducts } from "@/lib/data/admin/products";
import { PRODUCT_STATUSES } from "@/lib/validation/admin-product";
import { formatCurrency } from "@/lib/format";
import { ProductRowActions } from "@/components/admin/ProductRowActions";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; type?: string }>;
}) {
  const params = await searchParams;
  const products = await listAdminProducts({
    search: params.q,
    status: params.status,
    type: params.type,
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
          Products
        </h1>
        <Link
          href="/admin/products/new"
          className="rounded bg-brand px-4 py-2 font-heading text-sm font-bold uppercase tracking-wide text-ink hover:opacity-90"
        >
          New Product
        </Link>
      </div>

      <form className="mt-6 flex flex-wrap gap-3" method="get">
        <input
          type="search"
          name="q"
          defaultValue={params.q}
          placeholder="Search title or SKU..."
          className="rounded border border-charcoal/20 px-3 py-2 font-body text-sm"
        />
        <select name="type" defaultValue={params.type ?? ""} className="rounded border border-charcoal/20 px-3 py-2 font-body text-sm">
          <option value="">All types</option>
          <option value="pallet">Pallet</option>
          <option value="individual">Individual</option>
        </select>
        <select name="status" defaultValue={params.status ?? ""} className="rounded border border-charcoal/20 px-3 py-2 font-body text-sm">
          <option value="">All statuses</option>
          {PRODUCT_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s[0].toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="rounded border border-charcoal/30 px-4 py-2 font-body text-sm text-ink hover:border-ink"
        >
          Filter
        </button>
      </form>

      <div className="mt-6 overflow-x-auto rounded-lg border border-smoke bg-white">
        <table className="w-full text-left">
          <thead className="border-b border-smoke bg-smoke/50">
            <tr className="font-heading text-xs uppercase tracking-wide text-charcoal">
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-smoke last:border-b-0">
                <td className="px-4 py-3 font-body text-sm">
                  <Link href={`/admin/products/${p.id}/edit`} className="font-medium text-ink hover:text-brand">
                    {p.title}
                  </Link>
                  <p className="text-xs text-charcoal/60">{p.sku}</p>
                </td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">{p.categories?.name ?? "—"}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal capitalize">{p.type}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal capitalize">{p.status}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">{formatCurrency(p.price)}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">{p.is_featured ? "Yes" : ""}</td>
                <td className="px-4 py-3">
                  <ProductRowActions id={p.id} slug={p.slug} status={p.status} />
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center font-body text-sm text-charcoal">
                  No products match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
