import { Package, Boxes, ThumbsUp, Truck } from "lucide-react";
import type { SiteSettings } from "@/lib/data/site-settings";

export function StatsBar({ settings }: { settings: SiteSettings }) {
  const stats = [
    {
      Icon: Package,
      value: settings.pallets_sold ?? "—",
      label: "Pallets Sold",
    },
    {
      Icon: Boxes,
      value: settings.categories_count ?? "—",
      label: "Categories",
    },
    {
      Icon: ThumbsUp,
      value: settings.satisfaction_pct ?? "—",
      label: "Customer Satisfaction",
    },
    {
      Icon: Truck,
      value: "Nationwide",
      label: "Fast Shipping",
    },
  ];

  return (
    <section className="border-b border-smoke bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-10 sm:grid-cols-4">
        {stats.map(({ Icon, value, label }) => (
          <div key={label} className="flex flex-col items-center gap-2 text-center">
            <Icon className="h-7 w-7 text-brand" aria-hidden="true" />
            <p className="font-heading text-2xl font-bold text-ink">{value}</p>
            <p className="font-body text-sm text-charcoal">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
