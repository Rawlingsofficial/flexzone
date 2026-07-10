"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";

export async function updateInquiryStatus(id: string, status: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("inquiries").update({ status }).eq("id", id);
  revalidatePath("/admin/inquiries");
}

export async function updateInquiryNotes(id: string, notes: string) {
  const { supabase } = await requireAdmin();
  await supabase.from("inquiries").update({ internal_notes: notes }).eq("id", id);
  revalidatePath("/admin/inquiries");
}
