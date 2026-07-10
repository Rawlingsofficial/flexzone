"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LogOut } from "lucide-react";
import { ADMIN_NAV_LINKS } from "@/lib/admin-nav";
import { logout } from "@/lib/actions/auth";
import { Logo } from "@/components/layout/Logo";

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Admin">
      <ul className="flex flex-col gap-1">
        {ADMIN_NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={`block rounded px-3 py-2 font-heading text-sm uppercase tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                isActive(pathname, link.href)
                  ? "bg-brand text-ink"
                  : "text-smoke hover:bg-charcoal hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function AdminSidebar({ adminName }: { adminName?: string | null }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between border-b border-charcoal bg-ink px-4 py-3 lg:hidden">
        <Logo variant="dark" />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open admin menu"
          className="flex h-9 w-9 items-center justify-center text-white"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <aside className="hidden w-60 shrink-0 flex-col bg-ink p-4 lg:flex">
        <Logo variant="dark" />
        <p className="mt-1 font-body text-xs text-smoke">Admin</p>
        <div className="mt-6 flex-1">
          <NavLinks pathname={pathname} />
        </div>
        <div className="border-t border-charcoal pt-4">
          {adminName && <p className="mb-2 font-body text-xs text-smoke">{adminName}</p>}
          <form action={logout}>
            <button
              type="submit"
              className="flex items-center gap-2 font-body text-sm text-smoke hover:text-brand"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/70" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-ink p-4">
            <div className="flex items-center justify-between">
              <Logo variant="dark" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close admin menu"
                className="flex h-9 w-9 items-center justify-center text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flex-1">
              <NavLinks pathname={pathname} onNavigate={() => setMobileOpen(false)} />
            </div>
            <div className="border-t border-charcoal pt-4">
              {adminName && <p className="mb-2 font-body text-xs text-smoke">{adminName}</p>}
              <form action={logout}>
                <button
                  type="submit"
                  className="flex items-center gap-2 font-body text-sm text-smoke hover:text-brand"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Sign Out
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
