import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data/site-settings";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LeadForm } from "@/components/leads/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Tell us what you're looking for — pallets, truckloads, or individual items — and our sales team will follow up with pricing and availability.",
  alternates: { canonical: "/request-quote" },
};

export default async function RequestQuotePage() {
  const settings = await getSiteSettings();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Request a Quote", path: "/request-quote" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Request a Quote" }]} />
      <div className="mx-auto max-w-xl px-6 py-10">
        <h1 className="font-heading text-3xl font-bold uppercase tracking-tight text-ink">
          Request a Quote
        </h1>
        <p className="mt-2 font-body text-sm text-charcoal">
          Tell us what you&apos;re looking for and our sales team will follow up with pricing and
          availability.
        </p>
        <div className="mt-8">
          <LeadForm type="general" sourcePage="/request-quote" whatsappNumber={settings.whatsapp} />
        </div>
      </div>
    </>
  );
}
