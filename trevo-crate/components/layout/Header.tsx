import Link from "next/link";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NAV_LINKS } from "@/lib/nav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-charcoal bg-ink">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Logo variant="dark" />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-heading text-sm uppercase tracking-wide text-white transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/request-quote"
          className="hidden rounded bg-brand px-5 py-2.5 font-heading text-sm font-bold uppercase tracking-wide text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:inline-block"
        >
          Request a Quote
        </Link>

        <MobileNav />
      </div>
    </header>
  );
}
