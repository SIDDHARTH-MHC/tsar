import { ActiveSiteHeader } from "@/components/active-site-header";
import { MobileAdminNav } from "@/components/mobile-admin-nav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#f4f6f9] pb-20 lg:pb-0">
      <ActiveSiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-8">{children}</main>
      <MobileAdminNav />
    </div>
  );
}