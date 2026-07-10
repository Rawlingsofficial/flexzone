import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { getSiteSettings } from "@/lib/data/site-settings";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LeadForm } from "@/components/leads/LeadForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Trevo Crate — email, phone, WhatsApp, or send a message and our team will respond within one business day.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact" }]} />
      <div className="mx-auto max-w-5xl px-6 py-10 lg:grid lg:grid-cols-2 lg:gap-12">
        <div>
          <h1 className="font-heading text-3xl font-bold uppercase tracking-tight text-ink">
            Contact Us
          </h1>
          <p className="mt-2 font-body text-sm text-charcoal">
            Questions about inventory, freight, or an existing order? Reach out directly or send a
            message.
          </p>

          <ul className="mt-6 space-y-4">
            {settings.phone && (
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-brand" aria-hidden="true" />
                <a href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`} className="font-body text-sm text-ink hover:text-brand">
                  {settings.phone}
                </a>
              </li>
            )}
            {settings.email && (
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-brand" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="font-body text-sm text-ink hover:text-brand">
                  {settings.email}
                </a>
              </li>
            )}
            {settings.whatsapp && (
              <li className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-brand" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12.001 2C6.478 2 2 6.478 2 12c0 1.86.51 3.6 1.397 5.09L2 22l5.032-1.373A9.949 9.949 0 0 0 12.001 22c5.523 0 10-4.478 10-10s-4.477-10-10-10zm0 18.115a8.09 8.09 0 0 1-4.126-1.129l-.296-.176-3.06.836.828-3.001-.192-.31A8.096 8.096 0 0 1 3.885 12c0-4.478 3.638-8.115 8.116-8.115 4.477 0 8.115 3.637 8.115 8.115 0 4.478-3.638 8.115-8.115 8.115z" />
                </svg>
                <a href={`https://wa.me/${settings.whatsapp}`} className="font-body text-sm text-ink hover:text-brand">
                  Chat on WhatsApp
                </a>
              </li>
            )}
            {settings.address && (
              <li className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-brand" aria-hidden="true" />
                <span className="font-body text-sm text-ink">{settings.address}</span>
              </li>
            )}
            <li className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-brand" aria-hidden="true" />
              <span className="font-body text-sm text-ink">Mon&ndash;Fri, 9am&ndash;5pm EST</span>
            </li>
          </ul>
        </div>

        <div className="mt-10 lg:mt-0">
          <LeadForm type="contact_sales" sourcePage="/contact" whatsappNumber={settings.whatsapp} />
        </div>
      </div>
    </>
  );
}
