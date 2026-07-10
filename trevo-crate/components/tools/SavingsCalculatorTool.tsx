"use client";

import { useState } from "react";
import { CalculatorGrid, InputField, ResultRow, ResultBar } from "@/components/tools/CalculatorPage";
import { calculateSavings, perItemValue } from "@/lib/calculators";
import { formatCurrency } from "@/lib/format";

export function SavingsCalculatorTool() {
  const [retailValue, setRetailValue] = useState(5000);
  const [price, setPrice] = useState(1200);
  const [itemCount, setItemCount] = useState(0);

  const { savings, pct } = calculateSavings(retailValue, price);
  const hasItemCount = itemCount > 0;

  return (
    <CalculatorGrid
      inputs={
        <>
          <InputField label="Retail Value" value={retailValue} onChange={setRetailValue} suffix="$" />
          <InputField label="Trevo Crate Price" value={price} onChange={setPrice} suffix="$" />
          <InputField
            label="Estimated Item Count (optional)"
            value={itemCount}
            onChange={setItemCount}
            suffix="items"
          />
        </>
      }
      results={
        <>
          <ResultRow label="Retail Value" value={formatCurrency(retailValue)} />
          <ResultRow label="Price" value={`− ${formatCurrency(price)}`} />
          <ResultRow label="You Save" value={formatCurrency(savings)} />
          <ResultRow label="Savings %" value={`${Math.round(pct)}%`} emphasize />

          <ResultBar
            segments={[
              { label: `You Pay (${formatCurrency(price)})`, value: price, colorClass: "bg-charcoal/40" },
              { label: `You Save (${formatCurrency(savings)})`, value: Math.max(savings, 0), colorClass: "bg-brand" },
            ]}
          />

          {hasItemCount && (
            <div className="mt-6 grid grid-cols-2 gap-2 border-t border-charcoal/10 pt-4">
              <div className="rounded-md bg-white px-3 py-2.5 text-center">
                <p className="font-body text-[10px] uppercase tracking-wide text-charcoal/70">
                  Cost per Item
                </p>
                <p className="mt-1 font-heading text-sm font-bold text-ink">
                  {formatCurrency(perItemValue(price, itemCount))}
                </p>
              </div>
              <div className="rounded-md bg-white px-3 py-2.5 text-center">
                <p className="font-body text-[10px] uppercase tracking-wide text-charcoal/70">
                  Retail Value / Item
                </p>
                <p className="mt-1 font-heading text-sm font-bold text-ink">
                  {formatCurrency(perItemValue(retailValue, itemCount))}
                </p>
              </div>
            </div>
          )}
        </>
      }
    />
  );
}
