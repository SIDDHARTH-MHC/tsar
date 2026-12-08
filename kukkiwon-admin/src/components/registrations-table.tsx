"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { adminPaths } from "@/lib/admin-paths";
import type { Registration, RegistrationStatus } from "@/lib/registrations-data";
import { ParticipantType } from "@/components/participant-type";
import { StatusBadge } from "@/components/status-badge";

type CategoryFilter = Registration["category"] | "all";

const statusFilters: Array<RegistrationStatus | "all"> = [
  "all",
  "confirmed",
  "pending",
  "incomplete",
];

export function RegistrationsTable({
  data,
  totalCount,
}: {
  data: Registration[];
  totalCount: number;
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<RegistrationStatus | "all">("all");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.filter((row) => {
      const matchesCategory = category === "all" || row.category === category;
      const matchesStatus = status === "all" || row.status === status;
      const matchesQuery =
        !q ||
        row.name.toLowerCase().includes(q) ||
        row.kkwId.toLowerCase().includes(q) ||
        row.club.toLowerCase().includes(q) ||
        row.state.toLowerCase().includes(q);
      return matchesCategory && matchesStatus && matchesQuery;
    });
  }, [data, query, status, category]);

  return (
    <RegistrationsTableBody
      filtered={filtered}
      total={totalCount}
      query={query}
      setQuery={setQuery}
      status={status}
      setStatus={setStatus}
      category={category}
      setCategory={setCategory}
    />
  );
}

function RegistrationsTableBody({
  filtered,
  total,
  query,
  setQuery,
  status,
  setStatus,
  category,
  setCategory,
}: {
  filtered: Registration[];
  total: number;
  query: string;
  setQuery: (v: string) => void;
  status: RegistrationStatus | "all";
  setStatus: (v: RegistrationStatus | "all") => void;
  category: CategoryFilter;
  setCategory: (v: CategoryFilter) => void;
}) {
  const categoryFilters: CategoryFilter[] = [
    "all",
    "Athlete",
    "Coach",
    "Referee",
    "Spectator",
  ];
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <label className="block w-full max-w-md">
          <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#8b939c]">
            Search
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, KKW ID, club, state..."
            className="h-11 w-full rounded-lg border border-[#d7dce2] bg-white px-3 text-sm text-[#121418] outline-none ring-[#1a56ff] transition placeholder:text-[#a3abb5] focus:border-[#1a56ff] focus:ring-2"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {categoryFilters.map((item) => (
            <button
              key={`cat-${item}`}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-lg border px-3 py-2 text-[10px] font-bold uppercase tracking-wide transition ${
                category === item
                  ? "border-[#1a56ff] bg-[#eef3ff] text-[#1a56ff]"
                  : "border-[#d7dce2] bg-white text-[#5c6570] hover:border-[#b8c0cb]"
              }`}
            >
              {item === "Spectator" ? "athlete (from spectator)" : item}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setStatus(item)}
              className={`rounded-lg border px-3 py-2 text-[10px] font-bold uppercase tracking-wide transition ${
                status === item
                  ? "border-[#1a56ff] bg-[#eef3ff] text-[#1a56ff]"
                  : "border-[#d7dce2] bg-white text-[#5c6570] hover:border-[#b8c0cb]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 md:hidden">
        {filtered.map((row) => (
          <Link
            key={row.id}
            href={adminPaths.registrationDetail(row.id)}
            className="block rounded-xl border border-[#e8ecf0] bg-[#fafbfc] p-4 active:bg-[#f0f4ff]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#1a56ff]">{row.kkwId}</p>
                <p className="mt-1 truncate font-semibold text-[#121418]">{row.name}</p>
                <div className="mt-1 text-xs">
                  <ParticipantType category={row.category} />
                  <p className="text-[#8b939c]">{row.state}</p>
                </div>
                <p className="truncate text-xs text-[#8b939c]">{row.club}</p>
              </div>
              <StatusBadge status={row.status} />
            </div>
          </Link>
        ))}
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#e8ecf0] text-[10px] font-bold uppercase tracking-[0.14em] text-[#8b939c]">
              <th className="pb-3 pr-4">KKW ID</th>
              <th className="pb-3 pr-4">Name</th>
              <th className="pb-3 pr-4">Participant type</th>
              <th className="pb-3 pr-4">Belt / Dan</th>
              <th className="pb-3 pr-4">Club</th>
              <th className="pb-3 pr-4">State</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3">Details</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id} className="border-b border-[#f0f3f7] last:border-0">
                <td className="py-3 pr-4 font-semibold text-[#1a56ff]">{row.kkwId}</td>
                <td className="py-3 pr-4 font-medium">{row.name}</td>
                <td className="py-3 pr-4">
                  <ParticipantType category={row.category} />
                </td>
                <td className="py-3 pr-4 text-[#5c6570]">{row.belt}</td>
                <td className="py-3 pr-4 text-[#5c6570]">{row.club}</td>
                <td className="py-3 pr-4 text-[#5c6570]">{row.state}</td>
                <td className="py-3 pr-4">
                  <StatusBadge status={row.status} />
                </td>
                <td className="py-3">
                  <Link
                    href={adminPaths.registrationDetail(row.id)}
                    className="text-xs font-bold uppercase tracking-wide text-[#1a56ff] hover:underline"
                  >
                    Open
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-[#8b939c]">
        Showing {filtered.length} of {total.toLocaleString("en-IN")} registrations
      </p>
    </div>
  );
}