import Link from "next/link";
import Image from "next/image";

const HERO_IMAGE_URL = "/photos/webp/hero/hero_banner.webp";

export function Hero() {
  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-ink">
      <Image
        src={HERO_IMAGE_URL}
        alt="Trevo Crate warehouse floor stacked with liquidation pallets"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 text-center sm:text-left">
        <h1 className="font-heading text-4xl font-bold uppercase leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Liquidation Pallets
          <br />
          Wholesale Deals
          <br />
          <span className="text-brand">Unbeatable Value.</span>
        </h1>
        <p className="mt-5 max-w-xl font-body text-lg text-smoke sm:mx-0">
          Top brands. Massive savings. Delivered to your business.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/pallets"
            className="rounded bg-brand px-6 py-3 text-center font-heading text-sm font-bold uppercase tracking-wide text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Browse Inventory
          </Link>
          <Link
            href="/request-quote"
            className="rounded border border-white px-6 py-3 text-center font-heading text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
