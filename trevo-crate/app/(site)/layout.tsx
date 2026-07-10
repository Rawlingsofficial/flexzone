import type { Metadata } from "next";
import "../globals.css";
import { oswald, inter } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/jsonld";
import { getSiteSettings } from "@/lib/data/site-settings";

// Core rule #2 (CLAUDE.md): public pages are ISR, revalidated on demand via
// revalidatePath after admin edits. This sets the floor for every route;
// pages needing fresher data can set a lower value.
export const revalidate = 3600;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://trevocrate.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Trevo Crate — Liquidation Pallets & Wholesale Deals",
    template: "%s | Trevo Crate",
  },
  description:
    "Trevo Crate is a liquidation and wholesale company specializing in liquidation pallets, truckloads, overstock, returns, and high-demand products at unbeatable prices.",
};

export default async function SiteRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-ink font-body">
        <JsonLd data={organizationJsonLd(settings)} />
        <JsonLd data={websiteJsonLd()} />
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
