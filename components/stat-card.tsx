import { Badge } from "@/components/badge";

export function StatCard({
  label,
  value,
  change,
  tone,
}: {
  label: string;
  value: string;
  change: string;
  tone: string;
}) {
  return (
    <article className="group rounded-3xl border border-cyan-100 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-med-200 hover:shadow-xl">
      <p className="text-sm font-bold uppercase tracking-wide text-med-700">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <p className="text-4xl font-black tracking-tight text-slate-950">{value}</p>
        <Badge tone={tone}>{change}</Badge>
      </div>
    </article>
  );
}
