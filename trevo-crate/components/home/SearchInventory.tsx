"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

const CHIPS = [
  { label: "Pallets", basePath: "/pallets" },
  { label: "Individual", basePath: "/products" },
] as const;

export function SearchInventory() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [chip, setChip] = useState<(typeof CHIPS)[number]>(CHIPS[0]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const params = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
    router.push(`${chip.basePath}${params}`);
  }

  return (
    <section className="bg-smoke">
      <div className="mx-auto max-w-3xl px-6 py-10">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="inventory-search" className="sr-only">
            Search inventory
          </label>
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-charcoal/50"
              aria-hidden="true"
            />
            <input
              id="inventory-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product, brand, or SKU..."
              className="w-full rounded border border-charcoal/20 bg-white py-3 pl-10 pr-3 font-body text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            />
          </div>
          <button
            type="submit"
            className="rounded bg-ink px-6 py-3 font-heading text-sm font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Search
          </button>
        </form>

        <div className="mt-4 flex justify-center gap-2 sm:justify-start">
          {CHIPS.map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => setChip(c)}
              aria-pressed={chip.label === c.label}
              className={`rounded-full border px-4 py-1.5 font-heading text-xs uppercase tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                chip.label === c.label
                  ? "border-ink bg-ink text-white"
                  : "border-charcoal/30 bg-white text-charcoal hover:border-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
