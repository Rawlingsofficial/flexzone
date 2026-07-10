import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "./Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
  YoutubeIcon,
} from "@/components/icons/SocialIcons";
import { getActiveCategories, categoryHref } from "@/lib/data/categories";
import { getSiteSettings } from "@/lib/data/site-settings";

const TOOLS_LINKS = [
  { label: "All Tools", href: "/tools" },
  { label: "Profit Calculator", href: "/tools/profit-calculator" },
  { label: "Savings Calculator", href: "/tools/savings-calculator" },
  { label: "ROI Calculator", href: "/tools/roi-calculator" },
  { label: "Margin Calculator", href: "/tools/margin-calculator" },
  { label: "Freight Estimator", href: "/tools/freight-estimator" },
];

const COMPANY_LINKS = [
  { label: "About", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Grading Standards", href: "/grading-standards" },
  { label: "Shipping & Returns", href: "/shipping-returns" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", Icon: FacebookIcon },
  { label: "Instagram", href: "#", Icon: InstagramIcon },
  { label: "YouTube", href: "#", Icon: YoutubeIcon },
  { label: "TikTok", href: "#", Icon: TiktokIcon },
  { label: "LinkedIn", href: "#", Icon: LinkedinIcon },
];

export async function Footer() {
  const [categories, settings] = await Promise.all([
    getActiveCategories(),
    getSiteSettings(),
  ]);

  return (
    <footer className="bg-ink text-smoke">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <Logo variant="dark" />
            <p className="mt-3 max-w-xs font-body text-sm text-smoke">
              Liquidation. Wholesale. Value Delivered.
            </p>
            <ul className="mt-5 flex items-center gap-4">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-smoke transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Shop">
            <h2 className="font-heading text-sm uppercase tracking-wide text-white">
              Shop
            </h2>
            <ul className="mt-4 space-y-2">
              {categories.slice(0, 6).map((category) => (
                <li key={category.slug}>
                  <Link
                    href={categoryHref(category)}
                    className="font-body text-sm text-smoke transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/pallets"
                  className="font-body text-sm text-brand transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  View All Categories &rarr;
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Tools">
            <h2 className="font-heading text-sm uppercase tracking-wide text-white">
              Tools
            </h2>
            <ul className="mt-4 space-y-2">
              {TOOLS_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-smoke transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className="font-heading text-sm uppercase tracking-wide text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-smoke transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-heading text-sm uppercase tracking-wide text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 font-body text-sm text-smoke">
              {settings.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <Link
                    href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}
                    className="hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {settings.phone}
                  </Link>
                </li>
              )}
              {settings.email && (
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <Link
                    href={`mailto:${settings.email}`}
                    className="hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {settings.email}
                  </Link>
                </li>
              )}
              {settings.whatsapp && (
                <li>
                  <Link
                    href={`https://wa.me/${settings.whatsapp}`}
                    className="hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    Chat on WhatsApp
                  </Link>
                </li>
              )}
              {settings.address && <li>{settings.address}</li>}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-charcoal pt-6 font-body text-xs text-smoke/70 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Trevo Crate. All rights reserved.</p>
          <p>Trevo Crate LLC — business registration details on file, provided on request.</p>
        </div>
      </div>
    </footer>
  );
}
