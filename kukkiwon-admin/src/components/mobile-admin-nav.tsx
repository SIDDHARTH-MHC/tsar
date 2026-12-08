"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminPaths } from "@/lib/admin-paths";

const tabs = [
  { label: "Dashboard", href: adminPaths.dashboard, match: (p: string) => p === adminPaths.dashboard },
  {
    label: "Registrations",
    href: adminPaths.registrations,
    match: (p: string) => p.startsWith(adminPaths.registrations),
  },
  {
    label: "Settings",
    href: adminPaths.settings,
    match: (p: string) => p.startsWith(adminPaths.settings),
  },
];

export function MobileAdminNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e8ecf0] bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-sm lg:hidden">
      <ul className="mx-auto grid max-w-lg grid-cols-3 gap-1">
        {tabs.map((tab) => {
          const active = tab.match(pathname);
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={`flex flex-col items-center justify-center rounded-lg px-2 py-2 text-[10px] font-bold uppercase tracking-wide ${
                  active ? "bg-[#eef3ff] text-[#1a56ff]" : "text-[#5c6570]"
                }`}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}