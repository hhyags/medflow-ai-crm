import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/badge";

export function PortalMetricCard({
  label,
  value,
  helper,
  icon: Icon,
  tone = "cyan",
}: {
  label: string;
  value: string | number;
  helper: string;
  icon: LucideIcon;
  tone?: string;
}) {
  return (
    <article className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-med-200 hover:shadow-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-med-700">{label}</p>
          <p className="mt-3 text-4xl font-black text-slate-950">{value}</p>
        </div>
        <span className="grid size-12 place-items-center rounded-2xl bg-cyan-50 text-med-700">
          <Icon className="size-6" />
        </span>
      </div>
      <div className="mt-4">
        <Badge tone={tone}>{helper}</Badge>
      </div>
    </article>
  );
}

export function PortalPanel({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
      <div className="mb-5">
        <h2 className="text-2xl font-black text-slate-950">{title}</h2>
        {description ? <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function PortalListItem({
  title,
  meta,
  status,
}: {
  title: string;
  meta: string;
  status?: string;
}) {
  return (
    <article className="rounded-2xl bg-cyan-50 p-4 transition hover:bg-cyan-100/70">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-black text-slate-950">{title}</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">{meta}</p>
        </div>
        {status ? <Badge tone={status}>{status}</Badge> : null}
      </div>
    </article>
  );
}
