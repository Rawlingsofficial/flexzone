import type { Metadata } from "next";
import { CalculatorPage } from "@/components/tools/CalculatorPage";
import { FreightEstimatorTool } from "@/components/tools/FreightEstimatorTool";
import { Markdown } from "@/components/Markdown";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Pallet Freight Cost Estimator",
  description:
    "Estimate LTL freight shipping cost for a liquidation pallet by weight. Get a national-average price range before you request a quote.",
  alternates: { canonical: "/tools/freight-estimator" },
};

const explanation = `
## How the freight estimator works

Freight for a single pallet typically ships LTL (less-than-truckload), and cost scales with **weight**, **distance**, and **accessorial services** (liftgate, residential delivery) — the same factors carriers use to set exact rates.

This estimator starts from a weight-based rate bracket, then applies a distance-zone multiplier based on your destination ZIP relative to our Dallas, TX warehouse (nearby regions cost less, coast-to-coast costs more), plus a discount for shipping multiple pallets on one consolidated bill of lading. It's a starting point, not a quote.

### Worked example

A pallet weighing **950 lbs** falls in the 501-1,000 lb bracket (**$300-$500** base). Shipping to a nearby region keeps it near that base range; shipping coast-to-coast can run 60-75% higher. Add $100 for liftgate or $90 for residential delivery if either applies.

### Getting an exact number

For a firm quote, use **Request Freight Quote** on any pallet's product page — our team quotes against your actual ZIP code and the pallet's real dimensions.
`;

export default function FreightEstimatorPage() {
  return (
    <CalculatorPage
      title="Pallet Freight Cost Estimator"
      path="/tools/freight-estimator"
      intro="Estimate LTL freight cost by pallet weight — a starting point before requesting an exact quote."
      calculator={<FreightEstimatorTool />}
      explanation={<Markdown>{explanation}</Markdown>}
    />
  );
}
