import { RegistrationsTable } from "@/components/registrations-table";
import { PageIntro } from "@/components/page-intro";
import { AdminCard } from "@/components/admin-card";
import { adminPaths } from "@/lib/admin-paths";
import { formatCount, getStats, registrations } from "@/lib/registrations-data";

export default function RegistrationsPage() {
  const stats = getStats();

  return (
    <div className="space-y-6">
      <PageIntro
        title="All registrations"
        subtitle="Search and filter competitor intake records."
        backHref={adminPaths.dashboard}
        badge={`${formatCount(stats.total)} total`}
      />
      <AdminCard>
        <RegistrationsTable data={registrations} totalCount={stats.total} />
      </AdminCard>
    </div>
  );
}