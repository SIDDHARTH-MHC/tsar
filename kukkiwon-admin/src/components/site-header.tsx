import Image from "next/image";
import Link from "next/link";
import { adminPaths } from "@/lib/admin-paths";

const nav = [
  { label: "Dashboard", href: adminPaths.dashboard },
  { label: "Registrations", href: adminPaths.registrations },
  { label: "Settings", href: adminPaths.settings },
];

export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e8ecf0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:gap-6 md:px-8">
        <Link href={adminPaths.dashboard} className="flex min-w-0 items-center gap-2 md:gap-4">
          <HeaderLogos />
          <HeaderTitles />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[11px] font-semibold tracking-[0.18em] transition-colors ${
                active === item.href
                  ? "text-[#1a56ff]"
                  : "text-[#5c6570] hover:text-[#1a1f24]"
              }`}
            >
              {item.label.toUpperCase()}
            </Link>
          ))}
        </nav>
        <Link
          href="https://www.kukkiwonregistration.com/register"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 items-center gap-2 rounded-lg bg-[#1a56ff] px-4 py-2.5 text-[11px] font-bold tracking-wide text-white shadow-[0_8px_24px_rgba(26,86,255,0.28)] transition hover:bg-[#1447d9] lg:inline-flex"
        >
          REGISTER NOW
          <span aria-hidden>→</span>
        </Link>
      </div>
    </header>
  );
}

function HeaderLogos() {
  return (
    <div className="flex shrink-0 items-center gap-1.5 md:gap-2">
      <Image
        src="/branding/kukkiwon-official-logo.png"
        alt="Kukkiwon"
        width={40}
        height={40}
        className="h-8 w-8 object-contain md:h-10 md:w-10"
      />
      <Image
        src="/branding/kyorix-official-logo.png"
        alt="Kyorix"
        width={40}
        height={40}
        className="h-8 w-8 object-contain md:h-10 md:w-10"
      />
    </div>
  );
}

function HeaderTitles() {
  return (
    <div className="min-w-0">
      <p className="truncate text-xs font-extrabold tracking-wide text-[#121418] sm:text-sm md:text-base">
        KUKKIWON CUP 2026
      </p>
      <p className="hidden truncate text-[10px] font-semibold tracking-[0.12em] text-[#1a56ff] min-[400px]:block sm:text-[11px]">
        KUKKIWON INDIA NORTH BRANCH × KYORIX
      </p>
      <p className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-[0.14em] text-[#8b939c] sm:block">
        Admin portal
      </p>
    </div>
  );
}