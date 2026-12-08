import Link from "next/link";
import { AdminCard, SectionTitle } from "@/components/admin-card";
import { PageIntro } from "@/components/page-intro";
import { ParticipantType } from "@/components/participant-type";
import { StatusBadge } from "@/components/status-badge";
import { adminPaths } from "@/lib/admin-paths";
import { formatCount, getStats, registrations } from "@/lib/registrations-data";

export default function DashboardPage() {
  const stats = getStats();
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
    <div className="space-y-6 md:space-y-8">
      <PageIntro
        title="Registration overview"
        subtitle="Live snapshot of Kukkiwon Cup 2026 registration intake."
        badge="Admin · read only"
      />

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard label="Total participants" value={stats.participants} highlight />
        <StatCard label="Total registrations" value={stats.total} />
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
          <div className="space-y-3 md:hidden">
            {recent.map((row) => (
              <Link
                key={row.id}
                href={adminPaths.registrationDetail(row.id)}
                className="block rounded-xl border border-[#e8ecf0] bg-[#fafbfc] p-4 active:bg-[#f0f4ff]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#1a56ff]">{row.kkwId}</p>
                    <p className="mt-1 font-semibold text-[#121418]">{row.name}</p>
                    <ParticipantType category={row.category} />
                  </div>
                  <StatusBadge status={row.status} />
                </div>
              </Link>
            ))}
          </div>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#e8ecf0] text-[10px] font-bold uppercase tracking-[0.14em] text-[#8b939c]">
                  <th className="pb-3 pr-4">KKW ID</th>
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Participant type</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((row) => (
                  <tr key={row.id} className="border-b border-[#f0f3f7] last:border-0">
                    <td className="py-3 pr-4 font-semibold text-[#1a56ff]">{row.kkwId}</td>
                    <td className="py-3 pr-4 font-medium text-[#121418]">{row.name}</td>
                    <td className="py-3 pr-4">
                      <ParticipantType category={row.category} />
                    </td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="py-3">
                      <Link
                        href={adminPaths.registrationDetail(row.id)}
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
            title="Participants by type"
            icon={<span className="text-lg">🥋</span>}
          />
          <ul className="space-y-3">
            <BreakdownRow label="Athletes (participants)" value={stats.athletes} total={stats.total} />
            <BreakdownRow label="Coaches (participants)" value={stats.coaches} total={stats.total} />
            <BreakdownRow label="Referees (participants)" value={stats.referees} total={stats.total} />
            <BreakdownRow
              label="Spectators (participants)"
              value={stats.spectators}
              total={stats.total}
            />
          </ul>
          <Link
            href={adminPaths.registrations}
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
      <p className="mt-2 text-2xl font-extrabold text-[#121418] sm:text-3xl">
        {formatCount(value)}
      </p>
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
          {formatCount(value)} · {pct}%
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