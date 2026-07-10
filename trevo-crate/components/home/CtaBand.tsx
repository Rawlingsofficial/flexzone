import Link from "next/link";

export function CtaBand() {
  return (
    <section className="bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-16 text-center">
        <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
          Ready to source your next pallet?
        </h2>
        <Link
          href="/request-quote"
          className="rounded bg-brand px-8 py-3.5 font-heading text-sm font-bold uppercase tracking-wide text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Request a Quote
        </Link>
      </div>
    </section>
  );
}
