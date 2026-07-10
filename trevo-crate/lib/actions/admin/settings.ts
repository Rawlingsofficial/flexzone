"use server";

import { requireAdmin } from "@/lib/auth/admin";
import { revalidateSiteSettings } from "@/lib/revalidate";

export type SettingsFormState = { status: "idle" | "error" | "success"; message?: string };

const KEYS = [
  "pallets_sold",
  "categories_count",
  "satisfaction_pct",
  "phone",
  "whatsapp",
  "email",
  "address",
] as const;

export async function saveSiteSettings(
  _prevState: SettingsFormState,
  formData: FormData,
): Promise<SettingsFormState> {
  const { supabase } = await requireAdmin();

  const rows = KEYS.map((key) => ({
    key,
    value: String(formData.get(key) ?? "").trim(),
  }));

  const { error } = await supabase.from("site_settings").upsert(rows, { onConflict: "key" });
  if (error) return { status: "error", message: "Failed to save settings." };

  revalidateSiteSettings();
  return { status: "success", message: "Settings saved." };
}
