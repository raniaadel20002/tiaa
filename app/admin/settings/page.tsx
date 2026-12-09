import { AdminSettingsPage } from "@/src/features/admin/settings/admin-settings-page";
import siteSettingsCatalog from "@/site-settings.keys.json";

export default function Page() {
  return (
    <AdminSettingsPage
      settingKeys={siteSettingsCatalog.map((setting) => setting.key)}
    />
  );
}
