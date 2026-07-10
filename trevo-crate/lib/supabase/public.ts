import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Anon/publishable client with no cookie access — safe to use in Server
// Components that should stay statically generated (ISR). The cookie-bound
// client in server.ts touches Request-time APIs and forces dynamic
// rendering, so it's reserved for auth-dependent reads (e.g. /admin).
export function createPublicClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
