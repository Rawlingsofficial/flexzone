import { requireAdmin } from "@/lib/auth/admin";

export async function getDashboardStats() {
  const { supabase } = await requireAdmin();

  const [
    { count: totalProducts },
    { count: availableProducts },
    { count: newInquiries },
    { data: recentInquiries },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase.from("products").select("*", { count: "exact", head: true }).eq("status", "available"),
    supabase.from("inquiries").select("*", { count: "exact", head: true }).eq("status", "new"),
    supabase
      .from("inquiries")
      .select("id, name, email, type, status, created_at, product_snapshot")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  return {
    totalProducts: totalProducts ?? 0,
    availableProducts: availableProducts ?? 0,
    newInquiries: newInquiries ?? 0,
    recentInquiries: recentInquiries ?? [],
  };
}
