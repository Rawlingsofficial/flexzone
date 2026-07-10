"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/format";
import { estimatedResale as calcResale, calculateProfit } from "@/lib/calculators";

export function ProfitCalculator({
  price,
  retailValue,
}: {
  price: number;
  retailValue: number | null;
}) {
  const [resaleRate, setResaleRate] = useState(50);
  const [freight, setFreight] = useState(0);

  const estimatedResale = calcResale(retailValue ?? 0, resaleRate);
  const profit = calculateProfit(estimatedResale, price, freight);

  return (
    <div className="rounded-lg border border-smoke bg-smoke/40 p-5">
      <h2 className="font-heading text-sm font-bold uppercase tracking-wide text-ink">
        Quick Profit Estimate
      </h2>

      <label className="mt-4 block font-body text-sm text-charcoal">
        Estimated resale rate: <span className="font-bold text-ink">{resaleRate}%</span> of retail
        value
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

      <label className="mt-4 block font-body text-sm text-charcoal">
        Freight cost ($)
        <input
          type="number"
          inputMode="numeric"
          min={0}
          value={freight}
          onChange={(e) => setFreight(Number(e.target.value) || 0)}
          className="mt-2 w-full rounded border border-charcoal/20 px-2 py-1.5 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
      </label>

      <div className="mt-5 flex items-center justify-between border-t border-charcoal/10 pt-4">
        <span className="font-heading text-sm uppercase tracking-wide text-charcoal">
          Estimated Profit
        </span>
        <span
          className={`font-heading text-xl font-bold ${profit >= 0 ? "text-ink" : "text-red-700"}`}
        >
          {formatCurrency(profit)}
        </span>
      </div>
      <p className="mt-2 font-body text-xs text-charcoal/60">
        Estimate only: {formatCurrency(estimatedResale)} resale &minus; {formatCurrency(price)}{" "}
        purchase price &minus; {formatCurrency(freight)} freight. See the full{" "}
        <a href="/tools/profit-calculator" className="underline hover:text-brand">
          profit calculator
        </a>{" "}
        for more scenarios.
      </p>
    </div>
  );
}
