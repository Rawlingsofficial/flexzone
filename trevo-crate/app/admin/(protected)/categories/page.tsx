import Link from "next/link";
import { listAllCategories } from "@/lib/data/admin/categories";

export default async function AdminCategoriesPage() {
  const categories = await listAllCategories();

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
          Categories
        </h1>
        <Link
          href="/admin/categories/new"
          className="rounded bg-brand px-4 py-2 font-heading text-sm font-bold uppercase tracking-wide text-ink hover:opacity-90"
        >
          New Category
        </Link>
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-smoke bg-white">
        <table className="w-full text-left">
          <thead className="border-b border-smoke bg-smoke/50">
            <tr className="font-heading text-xs uppercase tracking-wide text-charcoal">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Active</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id} className="border-b border-smoke last:border-b-0">
                <td className="px-4 py-3 font-body text-sm">
                  <Link href={`/admin/categories/${c.id}/edit`} className="font-medium text-ink hover:text-brand">
                    {c.name}
                  </Link>
                </td>
                <td className="px-4 py-3 font-body text-sm capitalize text-charcoal">{c.type}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">{c.slug}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">{c.is_active ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
