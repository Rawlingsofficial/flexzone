"use client";

import { useState } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";

export function CalculatorPage({
  title,
  path,
  intro,
  calculator,
  explanation,
}: {
  title: string;
  path: string;
  intro: string;
  calculator: React.ReactNode;
  explanation: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: title, path },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }, { name: title }]} />

      <div className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="font-heading text-3xl font-bold uppercase tracking-tight text-ink">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl font-body text-sm text-charcoal">{intro}</p>

        <div className="mt-8">{calculator}</div>

        <div className="mt-12 max-w-3xl border-t border-smoke pt-8">{explanation}</div>

        <div className="mt-12 rounded-lg bg-ink px-8 py-10 text-center">
          <h2 className="font-heading text-xl font-bold uppercase tracking-tight text-white">
            Ready to see real numbers?
          </h2>
          <p className="mt-2 font-body text-sm text-smoke">
            Browse live inventory and run these numbers on an actual pallet.
          </p>
          <Link
            href="/pallets"
            className="mt-5 inline-block rounded bg-brand px-6 py-3 font-heading text-sm font-bold uppercase tracking-wide text-ink hover:opacity-90"
          >
            Browse Inventory
          </Link>
        </div>
      </div>
    </>
  );
}

export function InputField({
  label,
  value,
  onChange,
  suffix,
  min = 0,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  suffix?: string;
  min?: number;
}) {
  // Kept as a local text buffer (not derived from `value` on every render) —
  // native type="number" resets cursor position to the start on each
  // controlled re-render in Chromium, which garbles multi-digit typing.
  // Deriving the display purely from the numeric value has the same problem
  // for partial input like a trailing "." — so we only sanitize what the
  // user typed and let the parent's `value` be the calculation source.
  const [raw, setRaw] = useState(value === 0 ? "" : String(value));

  return (
    <label className="block">
      <span className="font-body text-sm font-medium text-ink">{label}</span>
      <div className="mt-1 flex items-center gap-2">
        <input
          type="text"
          inputMode="decimal"
          value={raw}
          onChange={(e) => {
            const next = e.target.value.replace(/[^\d.]/g, "");
            setRaw(next);
            const parsed = Number(next);
            onChange(next === "" || Number.isNaN(parsed) ? 0 : Math.max(min, parsed));
          }}
          placeholder="0"
          className="w-full rounded border border-charcoal/20 px-3 py-2 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
        {suffix && <span className="font-body text-sm text-charcoal">{suffix}</span>}
      </div>
    </label>
  );
}

export function ResultRow({
  label,
  value,
  emphasize,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <div className="flex items-center justify-between border-b border-charcoal/10 py-3 last:border-b-0">
      <span
        className={`font-body text-sm ${emphasize ? "font-heading uppercase tracking-wide text-charcoal" : "text-charcoal"}`}
      >
        {label}
      </span>
      <span
        className={
          emphasize ? "font-heading text-xl font-bold text-ink" : "font-body text-sm font-medium text-ink"
        }
      >
        {value}
      </span>
    </div>
  );
}

export function CalculatorGrid({
  inputs,
  results,
}: {
  inputs: React.ReactNode;
  results: React.ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-4 rounded-lg border border-smoke p-6">{inputs}</div>
      <div className="rounded-lg border border-smoke bg-smoke/40 p-6">{results}</div>
    </div>
  );
}

// Stacked horizontal bar visualizing how a total splits across segments —
// e.g. cost vs. profit — so the result isn't only a number.
export function ResultBar({
  segments,
}: {
  segments: { label: string; value: number; colorClass: string }[];
}) {
  const total = segments.reduce((sum, s) => sum + Math.max(s.value, 0), 0);

  return (
    <div className="mt-4">
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-charcoal/10">
        {segments.map((s) => (
          <div
            key={s.label}
            className={s.colorClass}
            style={{ width: `${total > 0 ? (Math.max(s.value, 0) / total) * 100 : 0}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {segments.map((s) => (
          <span
            key={s.label}
            className="flex items-center gap-1.5 font-body text-xs text-charcoal"
          >
            <span className={`h-2 w-2 shrink-0 rounded-full ${s.colorClass}`} aria-hidden="true" />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label?: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div>
      {label && <span className="font-body text-sm font-medium text-ink">{label}</span>}
      <div className={`inline-flex rounded-lg border border-charcoal/20 p-1 ${label ? "mt-1" : ""}`}>
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            aria-pressed={value === opt.value}
            className={`rounded-md px-3 py-1.5 font-body text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
              value === opt.value ? "bg-ink text-white" : "text-charcoal hover:text-ink"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ToggleField({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded border border-charcoal/20 px-3 py-2.5">
      <span>
        <span className="block font-body text-sm text-ink">{label}</span>
        {hint && <span className="block font-body text-xs text-charcoal/70">{hint}</span>}
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 shrink-0 accent-brand"
      />
    </label>
  );
}

export function Callout({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 rounded-md bg-brand/10 px-3 py-2.5 font-body text-xs leading-relaxed text-ink">
      {children}
    </p>
  );
}
