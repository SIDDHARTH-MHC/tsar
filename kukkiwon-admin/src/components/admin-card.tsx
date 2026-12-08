import type { ReactNode } from "react";

export function AdminCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] md:p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  step,
  title,
  icon,
}: {
  step?: string;
  title: string;
  icon?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-center gap-3">
      {icon ? (
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#eef3ff] text-[#1a56ff]">
          {icon}
        </div>
      ) : null}
      <h2 className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#121418]">
        {step ? `${step}. ` : ""}
        {title}
      </h2>
    </div>
  );
}