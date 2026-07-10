"use client";

import { useActionState } from "react";
import { submitInquiry, type InquiryFormState } from "@/lib/actions/inquiries";
import type { InquiryType } from "@/lib/validation/inquiry";

const initialState: InquiryFormState = { status: "idle" };

function Field({
  label,
  name,
  type = "text",
  required,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="font-body text-sm font-medium text-ink">
        {label}
        {required && <span className="text-brand"> *</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-1 w-full rounded border border-charcoal/20 px-3 py-2 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      />
      {error && <span className="mt-1 block font-body text-xs text-red-700">{error}</span>}
    </label>
  );
}

export function LeadForm({
  type,
  product,
  sourcePage,
  whatsappNumber,
}: {
  type: InquiryType;
  product?: { id: string; title: string; sku: string; price: number } | null;
  sourcePage: string;
  whatsappNumber?: string;
}) {
  const [state, formAction, pending] = useActionState(submitInquiry, initialState);

  if (state.status === "success") {
    return (
      <div>
        <p className="font-heading text-lg font-bold uppercase text-ink">Request received</p>
        <p className="mt-2 font-body text-sm text-charcoal">
          We typically respond within one business day.
        </p>
        {whatsappNumber && (
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block rounded bg-brand px-5 py-2.5 font-heading text-sm font-bold uppercase tracking-wide text-ink hover:opacity-90"
          >
            Continue on WhatsApp
          </a>
        )}
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="source_page" value={sourcePage} />
      {product && (
        <>
          <input type="hidden" name="product_id" value={product.id} />
          <input
            type="hidden"
            name="product_snapshot"
            value={JSON.stringify({ title: product.title, sku: product.sku, price: product.price })}
          />
        </>
      )}

      {/* Honeypot — hidden from real users, left blank by them, often filled by bots. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this field blank
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {product && (
        <p className="rounded bg-smoke px-3 py-2 font-body text-xs text-charcoal">
          Re: <span className="font-medium text-ink">{product.title}</span> (SKU {product.sku})
        </p>
      )}

      <Field label="Name" name="name" required error={state.fieldErrors?.name} />
      <Field label="Email" name="email" type="email" required error={state.fieldErrors?.email} />
      <Field label="Phone" name="phone" type="tel" error={state.fieldErrors?.phone} />
      <Field label="Company" name="company" error={state.fieldErrors?.company} />
      <Field
        label="Destination ZIP"
        name="destination_zip"
        error={state.fieldErrors?.destination_zip}
      />

      <label className="block">
        <span className="font-body text-sm font-medium text-ink">Message</span>
        <textarea
          name="message"
          rows={4}
          className="mt-1 w-full rounded border border-charcoal/20 px-3 py-2 font-body text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        />
      </label>

      {state.status === "error" && state.message && (
        <p className="font-body text-sm text-red-700">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-brand px-5 py-3 font-heading text-sm font-bold uppercase tracking-wide text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Sending..." : "Submit"}
      </button>
    </form>
  );
}
