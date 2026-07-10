import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, PiggyBank, TrendingUp, PieChart, Truck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Free Liquidation Calculators",
  description:
    "Free tools for liquidation buyers — estimate profit, savings, ROI, margin, and freight cost before you buy a pallet.",
  alternates: { canonical: "/tools" },
};

const TOOLS = [
  {
    Icon: Calculator,
    title: "Profit Calculator",
    description: "Estimate profit on a pallet before you buy, with an adjustable resale rate.",
    href: "/tools/profit-calculator",
  },
  {
    Icon: PiggyBank,
    title: "Savings Calculator",
    description: "See your savings dollar amount and percentage off retail.",
    href: "/tools/savings-calculator",
  },
  {
    Icon: TrendingUp,
    title: "ROI Calculator",
    description: "Return on investment — profit as a percentage of what you spent.",
    href: "/tools/roi-calculator",
  },
  {
    Icon: PieChart,
    title: "Margin Calculator",
    description: "Profit margin — profit as a percentage of resale revenue.",
    href: "/tools/margin-calculator",
  },
  {
    Icon: Truck,
    title: "Freight Estimator",
    description: "Estimate LTL freight cost for a pallet by weight.",
    href: "/tools/freight-estimator",
  },
];

export default function ToolsHubPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Tools" }]} />

      <div className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="font-heading text-3xl font-bold uppercase tracking-tight text-ink">
          Free Liquidation Calculators
        </h1>
        <p className="mt-2 max-w-2xl font-body text-sm text-charcoal">
          Run the numbers before you buy. Free tools for estimating profit, savings, ROI, margin,
          and freight cost on liquidation pallets and inventory.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {TOOLS.map(({ Icon, title, description, href }) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg border border-smoke bg-white p-6 transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <Icon className="h-7 w-7 text-brand" aria-hidden="true" />
              <h2 className="mt-3 font-heading text-lg font-bold uppercase tracking-wide text-ink">
                {title}
              </h2>
              <p className="mt-1 font-body text-sm text-charcoal">{description}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
