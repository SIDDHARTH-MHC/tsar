import Link from "next/link";

export function PageIntro({
  title,
  subtitle,
  backHref,
  badge,
}: {
  title: string;
  subtitle: string;
  backHref?: string;
  badge?: string;
}) {
  return (
    <div className="space-y-3">
      {backHref ? (
        <Link
          href={backHref}
          className="inline-flex items-center gap-1 text-sm font-medium text-[#8b939c] transition hover:text-[#1a56ff]"
        >
          <span aria-hidden>←</span> Back
        </Link>
      ) : null}
      <IntroHeading title={title} subtitle={subtitle} badge={badge} />
    </div>
  );
}

function IntroHeading({
  title,
  subtitle,
  badge,
}: {
  title: string;
  subtitle: string;
  badge?: string;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <h1 className="text-xl font-extrabold uppercase tracking-wide text-[#121418] sm:text-2xl md:text-3xl">
        {title}
      </h1>
      {badge ? (
        <span className="rounded-md border border-[#d7dce2] bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#5c6570]">
          {badge}
        </span>
      ) : null}
      <p className="w-full max-w-2xl text-sm text-[#6b7480]">{subtitle}</p>
    </div>
  );
}