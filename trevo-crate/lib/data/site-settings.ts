import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";

export type SiteSettings = Partial<{
  pallets_sold: string;
  categories_count: string;
  satisfaction_pct: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
}>;

export const getSiteSettings = cache(async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = createPublicClient();
  const { data } = await supabase.from("site_settings").select("key, value");

  return Object.fromEntries((data ?? []).map((row) => [row.key, row.value]));
});
