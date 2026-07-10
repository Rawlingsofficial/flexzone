import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Secret-key client that bypasses RLS. Server-only: revalidation webhooks,
// admin mutations, and lead-notification email sending. Never import this
// from a Client Component or expose SUPABASE_SECRET_KEY to the browser.
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}
