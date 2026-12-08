export type RegistrationStatus = "confirmed" | "pending" | "incomplete";

export type Registration = {
  id: string;
  kkwId: string;
  name: string;
  category: "Athlete" | "Coach" | "Referee" | "Spectator";
  belt: string;
  club: string;
  state: string;
  status: RegistrationStatus;
  registeredAt: string;
  email: string;
  phone: string;
};

export const registrations: Registration[] = [
  {
    id: "reg-1001",
    kkwId: "KKWID-4821",
    name: "Arjun Mehta",
    category: "Athlete",
    belt: "Black Belt",
    club: "Delhi Taekwondo Academy",
    state: "Delhi",
    status: "confirmed",
    registeredAt: "2026-03-10T09:14:00+05:30",
    email: "arjun.mehta@example.com",
    phone: "+91 98765 43210",
  },
  {
    id: "reg-1002",
    kkwId: "KKWID-3902",
    name: "Priya Sharma",
    category: "Athlete",
    belt: "Red Belt",
    club: "North Branch Dojang",
    state: "Haryana",
    status: "pending",
    registeredAt: "2026-03-10T11:02:00+05:30",
    email: "priya.sh@example.com",
    phone: "+91 98112 33445",
  },
  {
    id: "reg-1003",
    kkwId: "KKWID-7710",
    name: "Rohit Verma",
    category: "Coach",
    belt: "4th Dan",
    club: "Kyorix Performance Center",
    state: "Uttar Pradesh",
    status: "confirmed",
    registeredAt: "2026-03-09T16:40:00+05:30",
    email: "rohit.v@example.com",
    phone: "+91 99001 22887",
  },
  {
    id: "reg-1004",
    kkwId: "KKWID-1198",
    name: "Sneha Kapoor",
    category: "Referee",
    belt: "3rd Dan",
    club: "Kukkiwon India North",
    state: "Punjab",
    status: "incomplete",
    registeredAt: "2026-03-10T08:05:00+05:30",
    email: "sneha.k@example.com",
    phone: "+91 98220 55661",
  },
  {
    id: "reg-1005",
    kkwId: "KKWID-5523",
    name: "Kabir Singh",
    category: "Athlete",
    belt: "Blue Belt",
    club: "Chandigarh Tigers TKD",
    state: "Chandigarh",
    status: "confirmed",
    registeredAt: "2026-03-10T10:33:00+05:30",
    email: "kabir.s@example.com",
    phone: "+91 97844 12009",
  },
  {
    id: "reg-1006",
    kkwId: "KKWID-6644",
    name: "Ananya Das",
    category: "Spectator",
    belt: "—",
    club: "—",
    state: "West Bengal",
    status: "pending",
    registeredAt: "2026-03-10T12:18:00+05:30",
    email: "ananya.d@example.com",
    phone: "+91 98301 77440",
  },
];

export function getStats(regs: Registration[]) {
  const total = regs.length;
  const today = regs.filter((r) => r.registeredAt.startsWith("2026-03-10")).length;
  const confirmed = regs.filter((r) => r.status === "confirmed").length;
  const pending = regs.filter((r) => r.status === "pending").length;
  const incomplete = regs.filter((r) => r.status === "incomplete").length;
  const athletes = regs.filter((r) => r.category === "Athlete").length;

  return { total, today, confirmed, pending, incomplete, athletes };
}

export function getRegistrationById(id: string) {
  return registrations.find((r) => r.id === id);
}