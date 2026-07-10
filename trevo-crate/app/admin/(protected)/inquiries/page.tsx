import { listInquiries } from "@/lib/data/admin/inquiries";
import { InquiriesList } from "@/components/admin/InquiriesList";

export default async function AdminInquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const inquiries = await listInquiries(status);

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
        Inquiries
      </h1>
      <form className="mt-4 flex gap-3" method="get">
        <select name="status" defaultValue={status ?? ""} className="rounded border border-charcoal/20 px-3 py-2 font-body text-sm">
          <option value="">All statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="quoted">Quoted</option>
          <option value="closed_won">Closed Won</option>
          <option value="closed_lost">Closed Lost</option>
        </select>
        <button type="submit" className="rounded border border-charcoal/30 px-4 py-2 font-body text-sm text-ink hover:border-ink">
          Filter
        </button>
      </form>
      <div className="mt-6">
        <InquiriesList inquiries={inquiries} />
      </div>
    </div>
  );
}
