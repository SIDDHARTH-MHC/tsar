import { RegistrationsTable } from "@/components/registrations-table";
import { PageIntro } from "@/components/page-intro";
import { AdminCard } from "@/components/admin-card";
import { getStats, registrations } from "@/lib/mock-data";

export default function RegistrationsPage() {
  const stats = getStats(registrations);

  return (
    <div className="space-y-6">
      <PageIntro
        title="All registrations"
        subtitle="Search and filter competitor intake records. UI preview with mock data."
        backHref="/"
        badge={`${stats.total} total`}
      />
      <AdminCard>
        <RegistrationsTable data={registrations} />
      </AdminCard>
    </div>
  );
}