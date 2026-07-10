const CONDITION_LABELS: Record<string, string> = {
  new: "New",
  like_new: "Like New",
  open_box: "Open Box",
  customer_returns: "Customer Returns",
  shelf_pulls: "Shelf Pulls",
  overstock: "Overstock",
  salvage: "Salvage",
  mixed: "Mixed",
};

export function conditionLabel(condition: string): string {
  return CONDITION_LABELS[condition] ?? condition;
}

export const CONDITIONS = Object.keys(CONDITION_LABELS);

export const AVAILABILITY_STATUSES = ["available", "reserved", "sold"];

export function availabilityLabel(status: string): string {
  return status === "available" ? "Available" : (STATUS_LABELS[status] ?? status);
}

const STATUS_LABELS: Record<string, string> = {
  reserved: "Reserved",
  sold: "Sold",
};

export function statusRibbonLabel(status: string): string | null {
  return STATUS_LABELS[status] ?? null;
}

export function ctaLabel(type: "pallet" | "individual"): string {
  return type === "pallet" ? "Request This Pallet" : "Reserve This Item";
}
