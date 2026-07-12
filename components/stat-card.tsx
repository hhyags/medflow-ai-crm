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
    <article className="rounded-3xl border border-cyan-100 bg-white p-5 shadow-soft">
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <p className="text-3xl font-bold tracking-tight text-slate-950">{value}</p>
        <Badge tone={tone}>{change}</Badge>
      </div>
    </article>
  );
}
