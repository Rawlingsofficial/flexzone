import { getSiteSettings } from "@/lib/data/site-settings";
import { SettingsForm } from "@/components/admin/SettingsForm";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
        Settings
      </h1>
      <div className="mt-6 max-w-2xl">
        <SettingsForm settings={settings} />
      </div>
    </div>
  );
}
