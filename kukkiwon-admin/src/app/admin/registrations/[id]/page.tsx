import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminCard, SectionTitle } from "@/components/admin-card";
import { PageIntro } from "@/components/page-intro";
import { StatusBadge } from "@/components/status-badge";
import { adminPaths } from "@/lib/admin-paths";
import { participantTypeLabel } from "@/components/participant-type";
import { getRegistrationById } from "@/lib/registrations-data";

export default async function RegistrationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const registration = getRegistrationById(id);
  if (!registration) notFound();

  const registered = new Date(registration.registeredAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  return (
    <div className="space-y-6">
      <PageIntro
        title="Registration detail"
        subtitle={`${registration.name} · ${registration.kkwId}`}
        backHref={adminPaths.registrations}
        badge={participantTypeLabel(registration.category)}
      />

      <div className="rounded-2xl border-2 border-[#c7d9ff] bg-white p-4 md:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-md bg-[#1a56ff] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
            Strictly mandatory verification *
          </span>
          <StatusBadge status={registration.status} />
        </div>

        <AdminCard className="border-[#e8ecf0] shadow-none">
          <SectionTitle step="1" title="Competitor identification" icon={<span>🪪</span>} />
          <dl className="grid gap-4 sm:grid-cols-2">
            <Field label="KKW ID" value={registration.kkwId} highlight />
            <Field label="Full name" value={registration.name} />
            <Field label="Participant type" value={participantTypeLabel(registration.category)} />
            <Field label="Belt / Dan" value={registration.belt} />
          </dl>
        </AdminCard>
      </div>

      <AdminCard>
        <SectionTitle step="2" title="Club & contact" icon={<span>📍</span>} />
        <dl className="grid gap-4 sm:grid-cols-2">
          <Field label="Club / dojang" value={registration.club} />
          <Field label="State" value={registration.state} />
          <Field label="Email" value={registration.email} />
          <Field label="Phone" value={registration.phone} />
          <Field label="Registered at (IST)" value={registered} />
        </dl>
      </AdminCard>

      <div className="flex flex-wrap gap-3">
        <Link
          href={adminPaths.registrations}
          className="inline-flex items-center justify-center rounded-lg border border-[#d7dce2] bg-white px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#5c6570]"
        >
          Back to list
        </Link>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg bg-[#1a56ff] px-4 py-3 text-xs font-bold uppercase tracking-wide text-white opacity-90"
          disabled
          title="Available soon"
        >
          Export PDF (soon)
        </button>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <dt className="mb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8b939c]">
        {label}
      </dt>
      <dd
        className={`rounded-lg border border-[#e2e8f0] px-3 py-2.5 text-sm ${
          highlight ? "font-semibold text-[#1a56ff]" : "text-[#121418]"
        }`}
      >
        {value}
      </dd>
    </div>
  );
}