import type { RegistrationStatus } from "@/lib/registrations-data";

const styles: Record<RegistrationStatus, string> = {
  confirmed: "border-[#c7d9ff] bg-[#eef3ff] text-[#1a56ff]",
  pending: "border-[#f5e6c8] bg-[#fff9ee] text-[#9a6b00]",
  incomplete: "border-[#f0d4d8] bg-[#fff3f5] text-[#b4233a]",
};

const labels: Record<RegistrationStatus, string> = {
  confirmed: "Confirmed",
  pending: "Pending review",
  incomplete: "Incomplete",
};

export function StatusBadge({ status }: { status: RegistrationStatus }) {
  return (
    <span
      className={`inline-flex rounded-md border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}