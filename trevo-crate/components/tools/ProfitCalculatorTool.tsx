"use client";

import { useMemo, useState } from "react";
import {
  CalculatorGrid,
  InputField,
  ResultRow,
  ResultBar,
  Callout,
} from "@/components/tools/CalculatorPage";
import { estimatedResale, calculateProfit, breakevenResaleRate } from "@/lib/calculators";
import { formatCurrency } from "@/lib/format";

const SCENARIO_SPREAD = 15;

export function ProfitCalculatorTool() {
  const [price, setPrice] = useState(1200);
  const [retailValue, setRetailValue] = useState(5000);
  const [resaleRate, setResaleRate] = useState(50);
  const [freight, setFreight] = useState(150);

  const scenarios = useMemo(() => {
    const rates = {
      conservative: Math.max(5, resaleRate - SCENARIO_SPREAD),
      moderate: resaleRate,
      optimistic: Math.min(100, resaleRate + SCENARIO_SPREAD),
    };
    return {
      conservative: calculateProfit(estimatedResale(retailValue, rates.conservative), price, freight),
      moderate: calculateProfit(estimatedResale(retailValue, rates.moderate), price, freight),
      optimistic: calculateProfit(estimatedResale(retailValue, rates.optimistic), price, freight),
      rates,
    };
  }, [price, retailValue, resaleRate, freight]);

  const resale = estimatedResale(retailValue, resaleRate);
  const profit = scenarios.moderate;
  const breakeven = breakevenResaleRate(price, freight, retailValue);
  const totalCost = price + freight;

  return (
    <CalculatorGrid
      inputs={
        <>
          <InputField label="Pallet / Item Price" value={price} onChange={setPrice} suffix="$" />
          <InputField label="Retail Value" value={retailValue} onChange={setRetailValue} suffix="$" />
          <label className="block">
            <span className="font-body text-sm font-medium text-ink">
              Your resale rate estimate:{" "}
              <span className="font-bold text-ink">{resaleRate}%</span> of retail
            </span>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={resaleRate}
              onChange={(e) => setResaleRate(Number(e.target.value))}
              className="mt-2 w-full accent-brand"
            />
          </label>
          <InputField label="Freight Cost" value={freight} onChange={setFreight} suffix="$" />

          {retailValue > 0 && (
            <Callout>
              Breakeven resale rate: <strong>{Math.max(0, breakeven).toFixed(0)}%</strong> of
              retail. Sell above that rate and the pallet is profitable; below it, you lose money.
            </Callout>
          )}
        </>
      }
      results={
        <>
          <ResultRow label="Estimated Resale" value={formatCurrency(resale)} />
          <ResultRow label="Purchase Price" value={`− ${formatCurrency(price)}`} />
          <ResultRow label="Freight" value={`− ${formatCurrency(freight)}`} />
          <ResultRow label="Estimated Profit" value={formatCurrency(profit)} emphasize />

          <ResultBar
            segments={[
              { label: `Cost (${formatCurrency(totalCost)})`, value: totalCost, colorClass: "bg-charcoal/40" },
              {
                label: `Profit (${formatCurrency(Math.max(profit, 0))})`,
                value: Math.max(profit, 0),
                colorClass: "bg-brand",
              },
            ]}
          />

          <div className="mt-6 border-t border-charcoal/10 pt-4">
            <span className="font-body text-xs font-medium uppercase tracking-wide text-charcoal/70">
              Scenario comparison
            </span>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <ScenarioCard
                label="Conservative"
                rate={scenarios.rates.conservative}
                profit={scenarios.conservative}
              />
              <ScenarioCard
                label="Your Estimate"
                rate={scenarios.rates.moderate}
                profit={scenarios.moderate}
                active
              />
              <ScenarioCard
                label="Optimistic"
                rate={scenarios.rates.optimistic}
                profit={scenarios.optimistic}
              />
            </div>
          </div>
        </>
      }
    />
  );
}

function ScenarioCard({
  label,
  rate,
  profit,
  active,
}: {
  label: string;
  rate: number;
  profit: number;
  active?: boolean;
}) {
  return (
    <div
      className={`rounded-md border px-2 py-3 text-center ${
        active ? "border-ink bg-white" : "border-charcoal/15 bg-white/60"
      }`}
    >
      <p className="font-body text-[10px] uppercase tracking-wide text-charcoal/70">{label}</p>
      <p className="mt-0.5 font-body text-[10px] text-charcoal/60">{rate.toFixed(0)}% rate</p>
      <p
        className={`mt-1 font-heading text-sm font-bold ${profit >= 0 ? "text-ink" : "text-red-600"}`}
      >
        {formatCurrency(profit)}
      </p>
    </div>
  );
}
