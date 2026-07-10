"use client";

import { useState, useTransition } from "react";
import { X, Mail, Phone } from "lucide-react";
import type { AdminInquiry } from "@/lib/data/admin/inquiries";
import { updateInquiryStatus, updateInquiryNotes } from "@/lib/actions/admin/inquiries";
import { INQUIRY_STATUSES, inquiryTypeLabel, inquiryStatusLabel } from "@/lib/inquiry-labels";
import { formatCurrency } from "@/lib/format";

export function InquiriesList({ inquiries }: { inquiries: AdminInquiry[] }) {
  const [selected, setSelected] = useState<AdminInquiry | null>(null);

  return (
    <>
      <div className="overflow-x-auto rounded-lg border border-smoke bg-white">
        <table className="w-full text-left">
          <thead className="border-b border-smoke bg-smoke/50">
            <tr className="font-heading text-xs uppercase tracking-wide text-charcoal">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Received</th>
            </tr>
          </thead>
          <tbody>
            {inquiries.map((inq) => (
              <tr
                key={inq.id}
                onClick={() => setSelected(inq)}
                className="cursor-pointer border-b border-smoke last:border-b-0 hover:bg-smoke/30"
              >
                <td className="px-4 py-3 font-body text-sm">
                  <p className="font-medium text-ink">{inq.name}</p>
                  <p className="text-xs text-charcoal/60">{inq.email}</p>
                </td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">{inquiryTypeLabel(inq.type)}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">{inq.product_snapshot?.title ?? "—"}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">{inquiryStatusLabel(inq.status)}</td>
                <td className="px-4 py-3 font-body text-sm text-charcoal">
                  {new Date(inq.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {inquiries.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center font-body text-sm text-charcoal">
                  No inquiries yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selected && <InquiryDrawer inquiry={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

function InquiryDrawer({ inquiry, onClose }: { inquiry: AdminInquiry; onClose: () => void }) {
  const [isPending, startTransition] = useTransition();
  const [notes, setNotes] = useState(inquiry.internal_notes ?? "");
  const [status, setStatus] = useState(inquiry.status);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-ink/50" onClick={onClose} />
      <div className="relative flex h-full w-full max-w-md flex-col overflow-y-auto bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold uppercase text-ink">{inquiry.name}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="text-charcoal">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3 font-body text-sm">
          <p className="text-charcoal">
            <span className="font-medium text-ink">Type:</span> {inquiryTypeLabel(inquiry.type)}
          </p>
          {inquiry.product_snapshot?.title && (
            <p className="rounded bg-smoke px-3 py-2 text-charcoal">
              {inquiry.product_snapshot.title}
              {inquiry.product_snapshot.sku && ` (SKU ${inquiry.product_snapshot.sku})`}
              {inquiry.product_snapshot.price && ` — ${formatCurrency(inquiry.product_snapshot.price)}`}
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${inquiry.email}`} className="flex items-center gap-1 text-ink hover:text-brand">
              <Mail className="h-4 w-4" /> Email
            </a>
            {inquiry.phone && (
              <a
                href={`https://wa.me/${inquiry.phone.replace(/[^+\d]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-ink hover:text-brand"
              >
                <Phone className="h-4 w-4" /> WhatsApp
              </a>
            )}
          </div>
          {inquiry.company && (
            <p>
              <span className="font-medium text-ink">Company:</span> {inquiry.company}
            </p>
          )}
          {inquiry.destination_zip && (
            <p>
              <span className="font-medium text-ink">Destination ZIP:</span> {inquiry.destination_zip}
            </p>
          )}
          {inquiry.message && (
            <p className="whitespace-pre-wrap rounded border border-smoke p-3 text-charcoal">
              {inquiry.message}
            </p>
          )}
          {inquiry.source_page && (
            <p className="text-xs text-charcoal/60">From: {inquiry.source_page}</p>
          )}
          <p className="text-xs text-charcoal/60">
            Received {new Date(inquiry.created_at).toLocaleString()}
          </p>

          <label className="block">
            <span className="font-body text-sm font-medium text-ink">Status</span>
            <select
              value={status}
              onChange={(e) => {
                const next = e.target.value;
                setStatus(next);
                startTransition(() => updateInquiryStatus(inquiry.id, next));
              }}
              className="mt-1 w-full rounded border border-charcoal/20 bg-white px-3 py-2 text-sm"
            >
              {INQUIRY_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {inquiryStatusLabel(s)}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="font-body text-sm font-medium text-ink">Internal Notes</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={() => startTransition(() => updateInquiryNotes(inquiry.id, notes))}
              rows={4}
              className="mt-1 w-full rounded border border-charcoal/20 px-3 py-2 text-sm"
            />
          </label>
          {isPending && <p className="text-xs text-charcoal/60">Saving...</p>}
        </div>
      </div>
    </div>
  );
}
