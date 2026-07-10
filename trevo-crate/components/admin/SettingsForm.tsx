"use client";

import { useActionState } from "react";
import { saveSiteSettings, type SettingsFormState } from "@/lib/actions/admin/settings";
import { TextField, FormSection } from "@/components/admin/fields";
import type { SiteSettings } from "@/lib/data/site-settings";

const initialState: SettingsFormState = { status: "idle" };

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, formAction, pending] = useActionState(saveSiteSettings, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-6">
      <FormSection title="Homepage Stats Bar">
        <TextField label="Pallets Sold" name="pallets_sold" defaultValue={settings.pallets_sold} />
        <TextField label="Categories" name="categories_count" defaultValue={settings.categories_count} />
        <TextField label="Customer Satisfaction" name="satisfaction_pct" defaultValue={settings.satisfaction_pct} />
      </FormSection>

      <FormSection title="Contact Info">
        <TextField label="Phone" name="phone" defaultValue={settings.phone} />
        <TextField label="WhatsApp (digits only)" name="whatsapp" defaultValue={settings.whatsapp} />
        <TextField label="Email" name="email" type="email" defaultValue={settings.email} />
        <TextField label="Address" name="address" defaultValue={settings.address} />
      </FormSection>

      {state.status === "success" && <p className="font-body text-sm text-green-700">{state.message}</p>}
      {state.status === "error" && <p className="font-body text-sm text-red-700">{state.message}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-fit rounded bg-brand px-6 py-3 font-heading text-sm font-bold uppercase tracking-wide text-ink hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Saving..." : "Save Settings"}
      </button>
    </form>
  );
}
