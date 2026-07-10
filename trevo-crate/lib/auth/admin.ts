import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// The real authorization boundary (proxy.ts's check is optimistic-only).
// Admin CRUD deliberately uses this cookie-bound, RLS-scoped client rather
// than the secret-key admin client — Postgres RLS's `is_admin()` policies
// are the actual security backstop even if a caller forgets this check.
// Per DATABASE.md, the secret key is reserved for revalidation/email only.
export const requireAdmin = cache(async () => {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") redirect("/admin/login?error=unauthorized");

  return { user, profile, supabase };
});
