"use client";

import { useState } from "react";
import { CalculatorGrid, InputField, ResultRow, ResultBar, Callout } from "@/components/tools/CalculatorPage";
import { calculateProfit, calculateMargin, calculateMarkup } from "@/lib/calculators";
import { formatCurrency } from "@/lib/format";

export function MarginCalculatorTool() {
  const [price, setPrice] = useState(1200);
  const [freight, setFreight] = useState(150);
  const [revenue, setRevenue] = useState(2500);

  const cost = price + freight;
  const profit = calculateProfit(revenue, price, freight);
  const margin = calculateMargin(profit, revenue);
  const markup = calculateMarkup(profit, cost);

  return (
    <CalculatorGrid
      inputs={
        <>
          <InputField label="Pallet / Item Price" value={price} onChange={setPrice} suffix="$" />
          <InputField label="Freight Cost" value={freight} onChange={setFreight} suffix="$" />
          <InputField label="Revenue (Resale Value)" value={revenue} onChange={setRevenue} suffix="$" />

          <Callout>
            <strong>Margin</strong> = profit ÷ revenue. <strong>Markup</strong> = profit ÷ cost. Same
            deal, two different denominators — markup is always the larger number, and the two are
            easy to mix up when pricing inventory.
          </Callout>
        </>
      }
      results={
        <>
          <ResultRow label="Revenue" value={formatCurrency(revenue)} />
          <ResultRow label="Total Cost" value={`− ${formatCurrency(cost)}`} />
          <ResultRow label="Estimated Profit" value={formatCurrency(profit)} emphasize />

          <ResultBar
            segments={[
              { label: `Cost (${formatCurrency(cost)})`, value: cost, colorClass: "bg-charcoal/40" },
              { label: `Profit (${formatCurrency(Math.max(profit, 0))})`, value: Math.max(profit, 0), colorClass: "bg-brand" },
            ]}
          />

          <div className="mt-6 grid grid-cols-2 gap-2 border-t border-charcoal/10 pt-4">
            <div className="rounded-md bg-white px-3 py-2.5 text-center">
              <p className="font-body text-[10px] uppercase tracking-wide text-charcoal/70">Margin</p>
              <p className="mt-1 font-heading text-lg font-bold text-ink">{Math.round(margin)}%</p>
              <p className="font-body text-[10px] text-charcoal/60">of revenue</p>
            </div>
            <div className="rounded-md bg-white px-3 py-2.5 text-center">
              <p className="font-body text-[10px] uppercase tracking-wide text-charcoal/70">Markup</p>
              <p className="mt-1 font-heading text-lg font-bold text-ink">{Math.round(markup)}%</p>
              <p className="font-body text-[10px] text-charcoal/60">of cost</p>
            </div>
          </div>
        </>
      }
    />
  );
}
