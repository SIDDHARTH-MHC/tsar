"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { adminPaths } from "@/lib/admin-paths";

function activeFromPath(pathname: string) {
  if (pathname.startsWith(adminPaths.registrations)) return adminPaths.registrations;
  if (pathname.startsWith(adminPaths.settings)) return adminPaths.settings;
  return adminPaths.dashboard;
}

export function ActiveSiteHeader() {
  const pathname = usePathname();
  return <SiteHeader active={activeFromPath(pathname)} />;
}