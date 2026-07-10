"use client";

import { useState } from "react";
import { Truck, MessageCircleQuestion } from "lucide-react";
import { ctaLabel } from "@/lib/product-condition";
import { Modal } from "@/components/Modal";
import { LeadForm } from "@/components/leads/LeadForm";
import type { InquiryType } from "@/lib/validation/inquiry";

type ActionProduct = {
  id: string;
  slug: string;
  title: string;
  sku: string;
  price: number;
  type: "pallet" | "individual";
};

const MODAL_TITLES: Record<InquiryType, string> = {
  request_pallet: "Request This Pallet",
  reserve_item: "Reserve This Item",
  freight_quote: "Request Freight Quote",
  question: "Ask a Question",
  contact_sales: "Contact Sales",
  general: "Request a Quote",
};

export function ActionPanel({
  product,
  whatsappNumber,
}: {
  product: ActionProduct;
  whatsappNumber?: string;
}) {
  const [openType, setOpenType] = useState<InquiryType | null>(null);
  const primaryType: InquiryType = product.type === "pallet" ? "request_pallet" : "reserve_item";

  return (
    <>
      <div className="hidden flex-col gap-3 rounded-lg border border-smoke p-5 lg:sticky lg:top-24 lg:flex">
        <button
          type="button"
          onClick={() => setOpenType(primaryType)}
          className="rounded bg-brand px-5 py-3 font-heading text-sm font-bold uppercase tracking-wide text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          {ctaLabel(product.type)}
        </button>
        <button
          type="button"
          onClick={() => setOpenType("freight_quote")}
          className="flex items-center justify-center gap-2 rounded border border-ink px-5 py-3 font-heading text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <Truck className="h-4 w-4" aria-hidden="true" />
          Request Freight Quote
        </button>
        <button
          type="button"
          onClick={() => setOpenType("question")}
          className="flex items-center justify-center gap-2 rounded border border-charcoal/30 px-5 py-3 font-heading text-sm font-bold uppercase tracking-wide text-charcoal transition-colors hover:border-ink hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />
          Ask a Question
        </button>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-smoke bg-white p-3 lg:hidden">
        <button
          type="button"
          onClick={() => setOpenType("freight_quote")}
          aria-label="Request freight quote"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-ink text-ink"
        >
          <Truck className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setOpenType("question")}
          aria-label="Ask a question"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-charcoal/30 text-charcoal"
        >
          <MessageCircleQuestion className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setOpenType(primaryType)}
          className="flex-1 rounded bg-brand font-heading text-sm font-bold uppercase tracking-wide text-ink"
        >
          {ctaLabel(product.type)}
        </button>
      </div>
      {/* Spacer so the fixed mobile bar doesn't cover the footer content. */}
      <div className="h-20 lg:hidden" aria-hidden="true" />

      {openType && (
        <Modal title={MODAL_TITLES[openType]} onClose={() => setOpenType(null)}>
          <LeadForm
            type={openType}
            product={product}
            sourcePage={`/p/${product.slug}`}
            whatsappNumber={whatsappNumber}
          />
        </Modal>
      )}
    </>
  );
}
