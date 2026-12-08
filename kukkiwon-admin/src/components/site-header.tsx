import Image from "next/image";
import Link from "next/link";

const nav = [
  { label: "Dashboard", href: "/" },
  { label: "Registrations", href: "/registrations" },
  { label: "Settings", href: "/settings" },
];

export function SiteHeader({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e8ecf0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 md:px-8">
        <div className="flex min-w-0 items-center gap-3 md:gap-4">
          <HeaderLogos />
          <HeaderTitles />
        </div>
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
          className="hidden shrink-0 items-center gap-2 rounded-lg bg-[#1a56ff] px-4 py-2.5 text-[11px] font-bold tracking-wide text-white shadow-[0_8px_24px_rgba(26,86,255,0.28)] transition hover:bg-[#1447d9] sm:inline-flex"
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
    <div className="flex items-center gap-2">
      <Image
        src="/branding/kukkiwon-official-logo.png"
        alt="Kukkiwon"
        width={40}
        height={40}
        className="h-9 w-9 object-contain md:h-10 md:w-10"
      />
      <Image
        src="/branding/kyorix-official-logo.png"
        alt="Kyorix"
        width={40}
        height={40}
        className="h-9 w-9 object-contain md:h-10 md:w-10"
      />
    </div>
  );
}

function HeaderTitles() {
  return (
    <div className="min-w-0">
      <p className="truncate text-sm font-extrabold tracking-wide text-[#121418] md:text-base">
        KUKKIWON CUP 2026
      </p>
      <p className="truncate text-[10px] font-semibold tracking-[0.12em] text-[#1a56ff] md:text-[11px]">
        KUKKIWON INDIA NORTH BRANCH × KYORIX
      </p>
      <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#8b939c]">
        Admin portal
      </p>
    </div>
  );
}