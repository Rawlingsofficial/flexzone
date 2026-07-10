"use client";

import { useMemo, useState } from "react";
import { CalculatorGrid, InputField, ResultRow, ToggleField, Callout } from "@/components/tools/CalculatorPage";
import { estimateFreight } from "@/lib/freight-rates";
import { formatCurrency } from "@/lib/format";

export function FreightEstimatorTool() {
  const [weight, setWeight] = useState(950);
  const [zip, setZip] = useState("");
  const [palletCount, setPalletCount] = useState(1);
  const [liftgate, setLiftgate] = useState(false);
  const [residential, setResidential] = useState(false);

  const zipIsValid = zip === "" || /^\d{0,5}$/.test(zip);

  const estimate = useMemo(
    () =>
      estimateFreight({
        weightLbs: weight,
        destinationZip: /^\d{5}$/.test(zip) ? zip : undefined,
        palletCount,
        liftgate,
        residential,
      }),
    [weight, zip, palletCount, liftgate, residential],
  );

  return (
    <CalculatorGrid
      inputs={
        <>
          <InputField label="Pallet Weight" value={weight} onChange={setWeight} suffix="lbs" />

          <InputField
            label="Number of Pallets"
            value={palletCount}
            onChange={(v) => setPalletCount(Math.max(1, v))}
            suffix="pallets"
            min={1}
          />

          <label className="block">
            <span className="font-body text-sm font-medium text-ink">Destination ZIP</span>
            <input
              type="text"
              inputMode="numeric"
              value={zip}
              onChange={(e) => {
                const next = e.target.value.replace(/[^\d]/g, "").slice(0, 5);
                setZip(next);
              }}
              placeholder="e.g. 90210"
              className="mt-1 w-full rounded border border-charcoal/20 px-3 py-2 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            />
            {!zipIsValid && (
              <span className="mt-1 block font-body text-xs text-red-600">
                Enter a 5-digit ZIP code.
              </span>
            )}
          </label>

          <ToggleField
            label="Liftgate service"
            hint="No loading dock at delivery"
            checked={liftgate}
            onChange={setLiftgate}
          />
          <ToggleField
            label="Residential delivery"
            hint="Delivering to a home, not a business"
            checked={residential}
            onChange={setResidential}
          />
        </>
      }
      results={
        <>
          <ResultRow label="Weight" value={`${weight.toLocaleString()} lbs${palletCount > 1 ? ` × ${palletCount} pallets` : ""}`} />
          <ResultRow label="Shipping Zone" value={estimate.zoneLabel} />
          {estimate.accessorialTotal > 0 && (
            <ResultRow label="Accessorial Fees" value={`+ ${formatCurrency(estimate.accessorialTotal)}`} />
          )}
          <ResultRow
            label="Estimated Freight"
            value={`${formatCurrency(estimate.min)} – ${formatCurrency(estimate.max)}`}
            emphasize
          />

          <Callout>
            {zip
              ? `Zone-adjusted estimate for ${zip}, shipping from our Dallas, TX warehouse. `
              : "Enter a destination ZIP for a zone-adjusted estimate — showing a regional average for now. "}
            Actual cost depends on carrier, exact pickup/delivery address, and current freight
            market rates. Request an exact quote on any pallet&apos;s product page.
          </Callout>
        </>
      }
    />
  );
}
