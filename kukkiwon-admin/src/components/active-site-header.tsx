"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/site-header";

function activeFromPath(pathname: string) {
  if (pathname.startsWith("/registrations")) return "/registrations";
  if (pathname.startsWith("/settings")) return "/settings";
  return "/";
}

export function ActiveSiteHeader() {
  const pathname = usePathname();
  return <SiteHeader active={activeFromPath(pathname)} />;
}