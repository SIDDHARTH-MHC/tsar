import { AdminCard, SectionTitle } from "@/components/admin-card";
import { PageIntro } from "@/components/page-intro";
import { adminPaths } from "@/lib/admin-paths";

export default function SettingsPage() {
  return (
    <span className="block space-y-6">
      <PageIntro
        title="Portal settings"
        subtitle="Event branding and notification preferences for the admin portal."
        backHref={adminPaths.dashboard}
        badge="Admin"
      />

      <AdminCard>
        <SectionTitle step="1" title="Event branding" icon={<span>🎨</span>} />
        <div className="grid gap-4 md:grid-cols-2">
          <SettingsField label="Event name" value="Kukkiwon Cup 2026" />
          <SettingsField label="Organizer" value="Kukkiwon India North Branch × Kyorix" />
          <SettingsField label="Primary color" value="#1A56FF" />
          <SettingsField label="Public registration URL" value="kukkiwonregistration.com/register" />
        </div>
      </AdminCard>

      <AdminCard>
        <SectionTitle step="2" title="Notifications" icon={<span>✉️</span>} />
        <p className="mb-4 text-sm text-[#6b7480]">
          Email alerts and webhook hooks will connect here when backend work starts.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <SettingsField label="Admin alert email" value="admin@example.com" disabled />
          <SettingsField label="Daily summary" value="08:00 IST" disabled />
        </div>
        <button
          type="button"
          disabled
          className="mt-5 w-full rounded-lg bg-[#1a56ff]/50 px-4 py-3 text-xs font-bold uppercase tracking-wide text-white sm:w-auto"
        >
          Save changes (disabled)
        </button>
      </AdminCard>
    </span>
  );
}

function SettingsField({
  label,
  value,
  disabled,
}: {
  label: string;
  value: string;
  disabled?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#8b939c]">
        {label}
      </span>
      <input
        defaultValue={value}
        disabled={disabled}
        className="h-11 w-full rounded-lg border border-[#d7dce2] bg-white px-3 text-sm text-[#121418] outline-none focus:border-[#1a56ff] focus:ring-2 focus:ring-[#1a56ff] disabled:bg-[#f8fafc] disabled:text-[#8b939c]"
      />
    </label>
  );
}