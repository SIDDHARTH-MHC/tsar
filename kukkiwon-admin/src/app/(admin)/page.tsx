import Link from "next/link";
import { AdminCard, SectionTitle } from "@/components/admin-card";
import { PageIntro } from "@/components/page-intro";
import { StatusBadge } from "@/components/status-badge";
import { getStats, registrations } from "@/lib/mock-data";

export default function DashboardPage() {
  const stats = getStats(registrations);
  const recent = [...registrations]
    .sort(
      (a, b) =>
        new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime(),
    )
    .slice(0, 5);

  return <DashboardContent stats={stats} recent={recent} />;
}

function DashboardContent({
  stats,
  recent,
}: {
  stats: ReturnType<typeof getStats>;
  recent: typeof registrations;
}) {
  return (
    <div className="space-y-8">
      <PageIntro
        title="Registration overview"
        subtitle="Live snapshot of Kukkiwon Cup 2026 intake. Mock data for UI preview only."
        badge="Admin · read only"
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total registrations" value={stats.total} highlight />
        <StatCard label="Registered today" value={stats.today} />
        <StatCard label="Confirmed" value={stats.confirmed} />
        <StatCard label="Pending / incomplete" value={stats.pending + stats.incomplete} />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <AdminCard className="lg:col-span-3">
          <SectionTitle
            step="1"
            title="Recent registrations"
            icon={<span className="text-lg">📋</span>}
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#e8ecf0] text-[10px] font-bold uppercase tracking-[0.14em] text-[#8b939c]">
                  <th className="pb-3 pr-4">KKW ID</th>
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Category</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((row) => (
                  <tr key={row.id} className="border-b border-[#f0f3f7] last:border-0">
                    <td className="py-3 pr-4 font-semibold text-[#1a56ff]">{row.kkwId}</td>
                    <td className="py-3 pr-4 font-medium text-[#121418]">{row.name}</td>
                    <td className="py-3 pr-4 text-[#5c6570]">{row.category}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="py-3">
                      <Link
                        href={`/registrations/${row.id}`}
                        className="text-xs font-bold uppercase tracking-wide text-[#1a56ff] hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AdminCard>

        <AdminCard className="lg:col-span-2">
          <SectionTitle
            step="2"
            title="Category split"
            icon={<span className="text-lg">🥋</span>}
          />
          <ul className="space-y-3">
            <BreakdownRow label="Athletes" value={stats.athletes} total={stats.total} />
            <BreakdownRow
              label="Coaches"
              value={registrations.filter((r) => r.category === "Coach").length}
              total={stats.total}
            />
            <BreakdownRow
              label="Referees"
              value={registrations.filter((r) => r.category === "Referee").length}
              total={stats.total}
            />
            <BreakdownRow
              label="Spectators"
              value={registrations.filter((r) => r.category === "Spectator").length}
              total={stats.total}
            />
          </ul>
          <Link
            href="/registrations"
            className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#1a56ff] px-4 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#1447d9]"
          >
            View all registrations →
          </Link>
        </AdminCard>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <AdminCard
      className={
        highlight
          ? "border-[#c7d9ff] bg-gradient-to-br from-white to-[#f5f8ff]"
          : undefined
      }
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8b939c]">
        {label}
      </p>
      <p className="mt-2 text-3xl font-extrabold text-[#121418]">{value}</p>
    </AdminCard>
  );
}

function BreakdownRow({
  label,
  value,
  total,
}: {
  label: string;
  value: number;
  total: number;
}) {
  const pct = total ? Math.round((value / total) * 100) : 0;
  return (
    <li>
      <div className="mb-1 flex justify-between text-sm">
        <span className="font-medium text-[#121418]">{label}</span>
        <span className="text-[#5c6570]">
          {value} · {pct}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[#eef1f5]">
        <div
          className="h-full rounded-full bg-[#1a56ff]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </li>
  );
}