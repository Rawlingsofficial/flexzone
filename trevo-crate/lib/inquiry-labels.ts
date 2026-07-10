export const INQUIRY_STATUSES = ["new", "contacted", "quoted", "closed_won", "closed_lost"] as const;

const TYPE_LABELS: Record<string, string> = {
  request_pallet: "Pallet Request",
  reserve_item: "Item Reservation",
  freight_quote: "Freight Quote",
  question: "Question",
  contact_sales: "Contact Sales",
  general: "General",
};

export function inquiryTypeLabel(type: string): string {
  return TYPE_LABELS[type] ?? type;
}

export function inquiryStatusLabel(status: string): string {
  return status
    .split("_")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}
