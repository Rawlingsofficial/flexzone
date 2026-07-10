import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/admin";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { profile, user } = await requireAdmin();

  return (
    <div className="flex min-h-screen flex-col bg-smoke lg:flex-row">
      <AdminSidebar adminName={profile?.full_name ?? user.email} />
      <main className="flex-1 p-4 lg:p-8">{children}</main>
    </div>
  );
}
