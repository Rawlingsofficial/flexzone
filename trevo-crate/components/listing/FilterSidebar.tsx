"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { CategorySummary } from "@/lib/data/categories";
import { CONDITIONS, AVAILABILITY_STATUSES, conditionLabel, availabilityLabel } from "@/lib/product-condition";

export type FilterState = {
  categories: string[];
  conditions: string[];
  brands: string[];
  priceMin: string;
  priceMax: string;
  retailMin: string;
  retailMax: string;
  minSavings: string;
  statuses: string[];
};

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "savings_desc", label: "Savings: High to Low" },
  { value: "savings_asc", label: "Savings: Low to High" },
  { value: "retail_desc", label: "Retail Value: High to Low" },
];

function toggleValue(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function CheckboxGroup({
  legend,
  options,
  selected,
  onToggle,
}: {
  legend: string;
  options: { value: string; label: string }[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <fieldset className="border-t border-smoke py-4 first:border-t-0 first:pt-0">
      <legend className="font-heading text-xs font-bold uppercase tracking-wide text-ink">
        {legend}
      </legend>
      <div className="mt-3 flex flex-col gap-2">
        {options.map((opt) => (
          <label key={opt.value} className="flex items-center gap-2 font-body text-sm text-charcoal">
            <input
              type="checkbox"
              checked={selected.includes(opt.value)}
              onChange={() => onToggle(opt.value)}
              className="h-4 w-4 rounded border-charcoal/40 text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            />
            {opt.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function RangeInputs({
  legend,
  minValue,
  maxValue,
  onMinChange,
  onMaxChange,
}: {
  legend: string;
  minValue: string;
  maxValue: string;
  onMinChange: (v: string) => void;
  onMaxChange: (v: string) => void;
}) {
  return (
    <fieldset className="border-t border-smoke py-4 first:border-t-0 first:pt-0">
      <legend className="font-heading text-xs font-bold uppercase tracking-wide text-ink">
        {legend}
      </legend>
      <div className="mt-3 flex items-center gap-2">
        <input
          type="number"
          inputMode="numeric"
          placeholder="Min"
          value={minValue}
          onChange={(e) => onMinChange(e.target.value)}
          className="w-full rounded border border-charcoal/20 px-2 py-1.5 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
        <span className="text-charcoal/50">&ndash;</span>
        <input
          type="number"
          inputMode="numeric"
          placeholder="Max"
          value={maxValue}
          onChange={(e) => onMaxChange(e.target.value)}
          className="w-full rounded border border-charcoal/20 px-2 py-1.5 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
      </div>
    </fieldset>
  );
}

function FilterFields({
  filters,
  setFilters,
  categoryOptions,
  brandOptions,
}: {
  filters: FilterState;
  setFilters: (patch: Partial<FilterState>) => void;
  categoryOptions?: CategorySummary[];
  brandOptions: string[];
}) {
  return (
    <div>
      {categoryOptions && categoryOptions.length > 0 && (
        <CheckboxGroup
          legend="Category"
          options={categoryOptions.map((c) => ({ value: c.slug, label: c.name }))}
          selected={filters.categories}
          onToggle={(v) => setFilters({ categories: toggleValue(filters.categories, v) })}
        />
      )}
      <CheckboxGroup
        legend="Condition"
        options={CONDITIONS.map((c) => ({ value: c, label: conditionLabel(c) }))}
        selected={filters.conditions}
        onToggle={(v) => setFilters({ conditions: toggleValue(filters.conditions, v) })}
      />
      {brandOptions.length > 0 && (
        <CheckboxGroup
          legend="Brand"
          options={brandOptions.map((b) => ({ value: b, label: b }))}
          selected={filters.brands}
          onToggle={(v) => setFilters({ brands: toggleValue(filters.brands, v) })}
        />
      )}
      <RangeInputs
        legend="Price ($)"
        minValue={filters.priceMin}
        maxValue={filters.priceMax}
        onMinChange={(v) => setFilters({ priceMin: v })}
        onMaxChange={(v) => setFilters({ priceMax: v })}
      />
      <RangeInputs
        legend="Retail Value ($)"
        minValue={filters.retailMin}
        maxValue={filters.retailMax}
        onMinChange={(v) => setFilters({ retailMin: v })}
        onMaxChange={(v) => setFilters({ retailMax: v })}
      />
      <fieldset className="border-t border-smoke py-4">
        <legend className="font-heading text-xs font-bold uppercase tracking-wide text-ink">
          Minimum Savings (%)
        </legend>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          max={100}
          placeholder="e.g. 30"
          value={filters.minSavings}
          onChange={(e) => setFilters({ minSavings: e.target.value })}
          className="mt-3 w-full rounded border border-charcoal/20 px-2 py-1.5 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
      </fieldset>
      <CheckboxGroup
        legend="Availability"
        options={AVAILABILITY_STATUSES.map((s) => ({ value: s, label: availabilityLabel(s) }))}
        selected={filters.statuses}
        onToggle={(v) => setFilters({ statuses: toggleValue(filters.statuses, v) })}
      />
    </div>
  );
}

export function FilterSidebar({
  filters,
  setFilters,
  onClear,
  categoryOptions,
  brandOptions,
  resultCount,
}: {
  filters: FilterState;
  setFilters: (patch: Partial<FilterState>) => void;
  onClear: () => void;
  categoryOptions?: CategorySummary[];
  brandOptions: string[];
  resultCount: number;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="flex items-center gap-2 rounded border border-charcoal/30 px-4 py-2 font-heading text-sm font-bold uppercase tracking-wide text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Filters
        </button>
        <p className="font-body text-sm text-charcoal">{resultCount} results</p>
      </div>

      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-sm font-bold uppercase tracking-wide text-ink">
            Filters
          </h2>
          <button
            type="button"
            onClick={onClear}
            className="font-body text-xs text-charcoal underline hover:text-brand"
          >
            Clear all
          </button>
        </div>
        <FilterFields
          filters={filters}
          setFilters={setFilters}
          categoryOptions={categoryOptions}
          brandOptions={brandOptions}
        />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-full max-w-xs overflow-y-auto bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-sm font-bold uppercase tracking-wide text-ink">
                Filters
              </h2>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close filters"
                className="flex h-8 w-8 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <FilterFields
              filters={filters}
              setFilters={setFilters}
              categoryOptions={categoryOptions}
              brandOptions={brandOptions}
            />
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={onClear}
                className="flex-1 rounded border border-charcoal/30 py-2.5 font-heading text-sm font-bold uppercase tracking-wide text-ink"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded bg-brand py-2.5 font-heading text-sm font-bold uppercase tracking-wide text-ink"
              >
                Show {resultCount}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export { SORT_OPTIONS };
