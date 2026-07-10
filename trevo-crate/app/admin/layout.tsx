import type { Metadata } from "next";
import "../globals.css";
import { oswald, inter } from "@/lib/fonts";

// Separate root layout from (site) — the admin panel has no public
// Header/Footer, and per CLAUDE.md the whole /admin surface is unindexed.
export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s | Trevo Crate Admin",
  },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-smoke font-body text-ink">{children}</body>
    </html>
  );
}
