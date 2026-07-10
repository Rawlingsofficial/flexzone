import { Search, FileText, Send, Truck } from "lucide-react";

const STEPS = [
  { Icon: Search, title: "Browse", description: "Explore pallets and individual inventory." },
  { Icon: FileText, title: "Review Manifest", description: "See exactly what's in every pallet." },
  { Icon: Send, title: "Request Quote", description: "Submit your inquiry, hear back fast." },
  { Icon: Truck, title: "We Deliver", description: "Freight or pickup — your choice." },
];

export function HowItWorks() {
  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-center font-heading text-3xl font-bold uppercase tracking-tight text-white">
          How Liquidation Works
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STEPS.map(({ Icon, title, description }, i) => (
            <div key={title} className="relative flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand">
                <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
              </div>
              <p className="mt-3 font-heading text-xs uppercase tracking-wide text-brand">
                Step {i + 1}
              </p>
              <h3 className="mt-1 font-heading text-sm font-bold uppercase tracking-wide text-white">
                {title}
              </h3>
              <p className="mt-1 font-body text-sm text-smoke">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
