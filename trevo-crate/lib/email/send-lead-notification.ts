import "server-only";
import { Resend } from "resend";
import type { InquiryType } from "@/lib/validation/inquiry";

const TYPE_LABELS: Record<InquiryType, string> = {
  request_pallet: "Pallet Request",
  reserve_item: "Item Reservation",
  freight_quote: "Freight Quote Request",
  question: "Question",
  contact_sales: "Contact Sales",
  general: "General Inquiry",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendLeadNotification(input: {
  type: InquiryType;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  destination_zip?: string;
  message?: string;
  source_page?: string;
  productSnapshot?: { title?: string; sku?: string; price?: number } | null;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.SALES_NOTIFY_EMAIL;

  if (!apiKey || !notifyEmail) {
    console.warn(
      "RESEND_API_KEY or SALES_NOTIFY_EMAIL not set — skipping lead notification email.",
    );
    return;
  }

  const typeLabel = TYPE_LABELS[input.type];
  const productTitle = input.productSnapshot?.title;
  const subject = `[Lead] ${typeLabel}${productTitle ? ` — ${productTitle}` : ""}`;

  const rows = [
    ["Type", typeLabel],
    ["Name", input.name],
    ["Email", input.email],
    ["Phone", input.phone],
    ["Company", input.company],
    ["Destination ZIP", input.destination_zip],
    ["Product", productTitle],
    ["SKU", input.productSnapshot?.sku],
    ["Price at inquiry", input.productSnapshot?.price ? `$${input.productSnapshot.price}` : undefined],
    ["Source page", input.source_page],
  ].filter(([, value]) => value);

  const whatsappHref = input.phone
    ? `https://wa.me/${input.phone.replace(/[^+\d]/g, "")}`
    : null;

  const html = `
    <h2>${escapeHtml(subject)}</h2>
    <table cellpadding="4" cellspacing="0">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td><strong>${escapeHtml(label!)}</strong></td><td>${escapeHtml(String(value))}</td></tr>`,
        )
        .join("")}
    </table>
    ${input.message ? `<p><strong>Message:</strong><br/>${escapeHtml(input.message).replace(/\n/g, "<br/>")}</p>` : ""}
    <p>
      <a href="mailto:${encodeURIComponent(input.email)}">Reply by email</a>
      ${whatsappHref ? ` &nbsp;|&nbsp; <a href="${whatsappHref}">Reply on WhatsApp</a>` : ""}
    </p>
  `;

  const resend = new Resend(apiKey);
  await resend.emails.send({
    from: "Trevo Crate Leads <leads@trevocrate.com>",
    to: notifyEmail,
    replyTo: input.email,
    subject,
    html,
  });
}
