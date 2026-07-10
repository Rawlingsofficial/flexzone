import { requireAdmin } from "@/lib/auth/admin";

export type AdminInquiry = {
  id: string;
  type: string;
  status: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string | null;
  destination_zip: string | null;
  source_page: string | null;
  internal_notes: string | null;
  product_snapshot: { title?: string; sku?: string; price?: number } | null;
  created_at: string;
};

export async function listInquiries(status?: string): Promise<AdminInquiry[]> {
  const { supabase } = await requireAdmin();
  let query = supabase
    .from("inquiries")
    .select(
      "id, type, status, name, email, phone, company, message, destination_zip, source_page, internal_notes, product_snapshot, created_at",
    )
    .order("created_at", { ascending: false })
    .limit(200);

  if (status) query = query.eq("status", status);

  const { data } = await query;
  return (data ?? []) as unknown as AdminInquiry[];
}
