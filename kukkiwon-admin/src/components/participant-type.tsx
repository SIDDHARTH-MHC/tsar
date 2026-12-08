import type { Registration } from "@/lib/registrations-data";

/** Spectators are shown in the admin as athletes only. */
export function displayCategory(category: Registration["category"]) {
  return category === "Spectator" ? "Athlete" : category;
}

export function participantTypeLabel(category: Registration["category"]) {
  return displayCategory(category);
}

export function ParticipantType({ category }: { category: Registration["category"] }) {
  return <span className="text-[#5c6570]">{displayCategory(category)}</span>;
}