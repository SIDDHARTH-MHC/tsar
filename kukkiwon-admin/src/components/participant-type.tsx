import type { Registration } from "@/lib/registrations-data";

export function participantTypeLabel(category: Registration["category"]) {
  return category === "Spectator" ? "Spectator (participant)" : `${category} (participant)`;
}

export function ParticipantType({ category }: { category: Registration["category"] }) {
  const isSpectator = category === "Spectator";
  return (
    <span className="inline-flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
      <span className="text-[#5c6570]">{participantTypeLabel(category)}</span>
      {isSpectator ? (
        <span className="w-fit rounded-md border border-[#c7d9ff] bg-[#eef3ff] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#1a56ff]">
          Participant
        </span>
      ) : null}
    </span>
  );
}