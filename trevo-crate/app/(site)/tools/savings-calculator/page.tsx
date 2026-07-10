import type { Metadata } from "next";
import { CalculatorPage } from "@/components/tools/CalculatorPage";
import { SavingsCalculatorTool } from "@/components/tools/SavingsCalculatorTool";
import { Markdown } from "@/components/Markdown";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Liquidation Savings Calculator",
  description:
    "See exactly how much you save buying liquidation vs. retail. Compare retail value against wholesale price instantly.",
  alternates: { canonical: "/tools/savings-calculator" },
};

const explanation = `
## How the savings calculator works

**Savings = Retail Value − Price**
**Savings % = (Savings ÷ Retail Value) × 100**

This is the simplest number in liquidation buying, and the one most often quoted on product listings — the yellow "% OFF" badge on every Trevo Crate pallet and item is this exact calculation.

### Worked example

A pallet has a retail value of **$5,000** and a Trevo Crate price of **$1,200**.

Savings = $5,000 − $1,200 = **$3,800**
Savings % = ($3,800 ÷ $5,000) × 100 = **76%**

Keep in mind: savings vs. retail isn't the same as profit. Retail value assumes every item sells at full MSRP — your actual resale income depends on condition, demand, and how you sell. Use the [profit calculator](/tools/profit-calculator) for a more realistic resale estimate.
`;

export default function SavingsCalculatorPage() {
  return (
    <CalculatorPage
      title="Liquidation Savings Calculator"
      path="/tools/savings-calculator"
      intro="Compare retail value against price to see your savings dollar amount and percentage off."
      calculator={<SavingsCalculatorTool />}
      explanation={<Markdown>{explanation}</Markdown>}
    />
  );
}
