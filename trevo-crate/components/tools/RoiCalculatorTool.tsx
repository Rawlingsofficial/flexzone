"use client";

import { useState } from "react";
import { CalculatorGrid, InputField, ResultRow, ResultBar, Callout } from "@/components/tools/CalculatorPage";
import { calculateProfit, calculateRoi, annualizedRoi } from "@/lib/calculators";
import { formatCurrency } from "@/lib/format";

export function RoiCalculatorTool() {
  const [price, setPrice] = useState(1200);
  const [freight, setFreight] = useState(150);
  const [resaleValue, setResaleValue] = useState(2500);
  const [sellThroughDays, setSellThroughDays] = useState(45);

  const totalCost = price + freight;
  const profit = calculateProfit(resaleValue, price, freight);
  const roi = calculateRoi(profit, totalCost);
  const annualized = annualizedRoi(roi, sellThroughDays);

  return (
    <CalculatorGrid
      inputs={
        <>
          <InputField label="Pallet / Item Price" value={price} onChange={setPrice} suffix="$" />
          <InputField label="Freight Cost" value={freight} onChange={setFreight} suffix="$" />
          <InputField label="Estimated Resale Value" value={resaleValue} onChange={setResaleValue} suffix="$" />
          <label className="block">
            <span className="font-body text-sm font-medium text-ink">
              Expected sell-through time:{" "}
              <span className="font-bold text-ink">{sellThroughDays} days</span>
            </span>
            <input
              type="range"
              min={7}
              max={180}
              step={1}
              value={sellThroughDays}
              onChange={(e) => setSellThroughDays(Number(e.target.value))}
              className="mt-2 w-full accent-brand"
            />
          </label>

          <Callout>
            Annualizing lets you compare deals with different holding periods on equal footing — a
            40% ROI over 30 days beats a 40% ROI over 180 days, because you can redeploy that
            capital roughly six times a year instead of twice.
          </Callout>
        </>
      }
      results={
        <>
          <ResultRow label="Total Cost (price + freight)" value={formatCurrency(totalCost)} />
          <ResultRow label="Estimated Profit" value={formatCurrency(profit)} />
          <ResultRow label="ROI" value={`${Math.round(roi)}%`} emphasize />

          <ResultBar
            segments={[
              { label: `Cost (${formatCurrency(totalCost)})`, value: totalCost, colorClass: "bg-charcoal/40" },
              { label: `Profit (${formatCurrency(Math.max(profit, 0))})`, value: Math.max(profit, 0), colorClass: "bg-brand" },
            ]}
          />

          <div className="mt-6 border-t border-charcoal/10 pt-4">
            <p className="font-body text-xs font-medium uppercase tracking-wide text-charcoal/70">
              Annualized ROI
            </p>
            <p className="mt-1 font-heading text-2xl font-bold text-ink">
              {Math.round(annualized).toLocaleString()}%
            </p>
            <p className="mt-1 font-body text-xs text-charcoal/70">
              If you kept redeploying capital into similar {sellThroughDays}-day deals for a full
              year.
            </p>
          </div>
        </>
      }
    />
  );
}
