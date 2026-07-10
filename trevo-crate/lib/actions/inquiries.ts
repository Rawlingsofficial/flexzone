"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { inquirySchema } from "@/lib/validation/inquiry";
import { sendLeadNotification } from "@/lib/email/send-lead-notification";

export type InquiryFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

const RATE_LIMIT_WINDOW_MS = 60_000;

export async function submitInquiry(
  _prevState: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  const parsed = inquirySchema.safeParse(Object.fromEntries(formData.entries()));

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]?.toString();
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Please fix the errors below.", fieldErrors };
  }

  const data = parsed.data;

  // Honeypot tripped — pretend success, don't insert or email.
  if (data.website) {
    return { status: "success" };
  }

  const supabase = createAdminClient();

  const { count } = await supabase
    .from("inquiries")
    .select("*", { count: "exact", head: true })
    .eq("email", data.email)
    .gte("created_at", new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString());

  if (count && count > 0) {
    return {
      status: "error",
      message: "You already submitted a request. We'll be in touch shortly.",
    };
  }

  let productSnapshot: { title?: string; sku?: string; price?: number } | null = null;
  if (data.product_snapshot) {
    try {
      productSnapshot = JSON.parse(data.product_snapshot);
    } catch {
      productSnapshot = null;
    }
  }

  const { error } = await supabase.from("inquiries").insert({
    type: data.type,
    name: data.name,
    email: data.email,
    phone: data.phone || null,
    company: data.company || null,
    destination_zip: data.destination_zip || null,
    message: data.message || null,
    product_id: data.product_id || null,
    product_snapshot: productSnapshot,
    source_page: data.source_page || null,
  });

  if (error) {
    console.error("Failed to insert inquiry", error);
    return {
      status: "error",
      message: "Something went wrong. Please try again or email us directly.",
    };
  }

  await sendLeadNotification({
    type: data.type,
    name: data.name,
    email: data.email,
    phone: data.phone || undefined,
    company: data.company || undefined,
    destination_zip: data.destination_zip || undefined,
    message: data.message || undefined,
    source_page: data.source_page || undefined,
    productSnapshot,
  }).catch((err) => {
    console.error("Failed to send lead notification email", err);
  });

  return { status: "success" };
}
