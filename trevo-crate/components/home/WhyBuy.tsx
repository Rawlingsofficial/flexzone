import { ShieldCheck, PackageCheck, Tag, Headset } from "lucide-react";

const VALUE_PROPS = [
  {
    Icon: ShieldCheck,
    title: "Trusted & Reliable",
    description: "Manifested inventory, accurate condition grading, no surprises.",
  },
  {
    Icon: PackageCheck,
    title: "Quality Inventory",
    description: "Sourced directly from major retailers and brands.",
  },
  {
    Icon: Tag,
    title: "Unbeatable Value",
    description: "Deep savings off retail on every pallet and item.",
  },
  {
    Icon: Headset,
    title: "Dedicated Support",
    description: "Real answers before and after you buy.",
  },
];

export function WhyBuy() {
  return (
    <section className="bg-smoke">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-center font-heading text-3xl font-bold uppercase tracking-tight text-ink">
          Why Buy From Trevo Crate
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {VALUE_PROPS.map(({ Icon, title, description }) => (
            <div key={title} className="flex flex-col items-center text-center">
              <Icon className="h-9 w-9 text-ink" aria-hidden="true" />
              <h3 className="mt-3 font-heading text-sm font-bold uppercase tracking-wide text-ink">
                {title}
              </h3>
              <p className="mt-1 font-body text-sm text-charcoal">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
