import Link from "next/link";
import { getDashboardStats } from "@/lib/data/admin/dashboard";
import { inquiryTypeLabel } from "@/lib/inquiry-labels";

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  const cards = [
    { label: "Total Products", value: stats.totalProducts, href: "/admin/products" },
    { label: "Available Products", value: stats.availableProducts, href: "/admin/products?status=available" },
    { label: "New Inquiries", value: stats.newInquiries, href: "/admin/inquiries?status=new" },
  ];

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
        Dashboard
      </h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-lg border border-smoke bg-white p-5 hover:border-brand"
          >
            <p className="font-heading text-3xl font-bold text-ink">{card.value}</p>
            <p className="mt-1 font-body text-sm text-charcoal">{card.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold uppercase tracking-wide text-ink">
            Recent Inquiries
          </h2>
          <Link href="/admin/inquiries" className="font-body text-sm text-ink hover:text-brand">
            View all &rarr;
          </Link>
        </div>
        <div className="mt-3 overflow-x-auto rounded-lg border border-smoke bg-white">
          <table className="w-full text-left">
            <thead className="border-b border-smoke bg-smoke/50">
              <tr className="font-heading text-xs uppercase tracking-wide text-charcoal">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Received</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentInquiries.map((inq) => (
                <tr key={inq.id} className="border-b border-smoke last:border-b-0">
                  <td className="px-4 py-3 font-body text-sm text-ink">{inq.name}</td>
                  <td className="px-4 py-3 font-body text-sm text-charcoal">{inquiryTypeLabel(inq.type)}</td>
                  <td className="px-4 py-3 font-body text-sm capitalize text-charcoal">{inq.status}</td>
                  <td className="px-4 py-3 font-body text-sm text-charcoal">
                    {new Date(inq.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {stats.recentInquiries.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center font-body text-sm text-charcoal">
                    No inquiries yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
