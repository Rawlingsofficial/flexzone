"use client";

import { useMemo } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import type { ProductCardData } from "@/lib/data/products";
import type { CategorySummary } from "@/lib/data/categories";
import { ProductGrid } from "@/components/product/ProductGrid";
import { FilterSidebar, SORT_OPTIONS, type FilterState } from "@/components/listing/FilterSidebar";

export function ProductListing({
  products,
  categoryOptions,
}: {
  products: ProductCardData[];
  categoryOptions?: CategorySummary[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const searchParamsKey = searchParams.toString();
  const filters: FilterState = useMemo(
    () => ({
      categories: searchParams.getAll("category"),
      conditions: searchParams.getAll("condition"),
      brands: searchParams.getAll("brand"),
      priceMin: searchParams.get("priceMin") ?? "",
      priceMax: searchParams.get("priceMax") ?? "",
      retailMin: searchParams.get("retailMin") ?? "",
      retailMax: searchParams.get("retailMax") ?? "",
      minSavings: searchParams.get("minSavings") ?? "",
      statuses: searchParams.getAll("status"),
    }),
    // Re-derive whenever the query string changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [searchParamsKey],
  );
  const sort = searchParams.get("sort") ?? "newest";
  const q = searchParams.get("q") ?? "";

  const brandOptions = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand).filter((b): b is string => !!b))).sort(),
    [products],
  );

  const filtered = useMemo(() => {
    let result = products;

    if (q) {
      const needle = q.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(needle) ||
          p.brand?.toLowerCase().includes(needle) ||
          p.category?.name.toLowerCase().includes(needle),
      );
    }
    if (filters.categories.length) {
      result = result.filter((p) => p.category && filters.categories.includes(p.category.slug));
    }
    if (filters.conditions.length) {
      result = result.filter((p) => filters.conditions.includes(p.condition));
    }
    if (filters.brands.length) {
      result = result.filter((p) => p.brand && filters.brands.includes(p.brand));
    }
    if (filters.priceMin) result = result.filter((p) => p.price >= Number(filters.priceMin));
    if (filters.priceMax) result = result.filter((p) => p.price <= Number(filters.priceMax));
    if (filters.retailMin)
      result = result.filter((p) => (p.retail_value ?? 0) >= Number(filters.retailMin));
    if (filters.retailMax)
      result = result.filter((p) => (p.retail_value ?? 0) <= Number(filters.retailMax));
    if (filters.minSavings)
      result = result.filter((p) => (p.savings_pct ?? 0) >= Number(filters.minSavings));
    if (filters.statuses.length) {
      result = result.filter((p) => filters.statuses.includes(p.status));
    }

    result = [...result].sort((a, b) => {
      switch (sort) {
        case "price_asc":
          return a.price - b.price;
        case "price_desc":
          return b.price - a.price;
        case "savings_desc":
          return (b.savings_pct ?? 0) - (a.savings_pct ?? 0);
        case "savings_asc":
          return (a.savings_pct ?? 0) - (b.savings_pct ?? 0);
        case "retail_desc":
          return (b.retail_value ?? 0) - (a.retail_value ?? 0);
        default:
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
    });

    return result;
  }, [products, q, filters, sort]);

  function updateParams(patch: Record<string, string | string[] | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(patch)) {
      params.delete(key);
      if (value == null) continue;
      if (Array.isArray(value)) {
        value.forEach((v) => params.append(key, v));
      } else if (value !== "") {
        params.set(key, value);
      }
    }
    router.replace(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  }

  function setFilters(patch: Partial<FilterState>) {
    updateParams(
      Object.fromEntries(
        Object.entries(patch).map(([key, value]) => [
          key === "categories"
            ? "category"
            : key === "conditions"
              ? "condition"
              : key === "brands"
                ? "brand"
                : key === "statuses"
                  ? "status"
                  : key,
          value as string | string[] | null,
        ]),
      ),
    );
  }

  function clearFilters() {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    router.replace(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:flex lg:items-start lg:gap-8">
      <FilterSidebar
        filters={filters}
        setFilters={setFilters}
        onClear={clearFilters}
        categoryOptions={categoryOptions}
        brandOptions={brandOptions}
        resultCount={filtered.length}
      />

      <div className="flex-1">
        <div className="hidden items-center justify-between lg:flex">
          <p className="font-body text-sm text-charcoal">{filtered.length} results</p>
          <label className="flex items-center gap-2 font-body text-sm text-charcoal">
            Sort by
            <select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value === "newest" ? null : e.target.value })}
              className="rounded border border-charcoal/20 px-2 py-1.5 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mb-4 lg:hidden">
          <label className="flex items-center gap-2 font-body text-sm text-charcoal">
            Sort by
            <select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value === "newest" ? null : e.target.value })}
              className="flex-1 rounded border border-charcoal/20 px-2 py-1.5 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 lg:mt-6">
          <ProductGrid products={filtered} />
        </div>
      </div>
    </div>
  );
}
