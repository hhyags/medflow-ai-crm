import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { getStore } from "@/lib/prototype-store";

export default function AuditLogsPage() {
  const { auditEvents } = getStore();

  return (
    <AppShell>
      <PageHeader eyebrow="Security and compliance" title="Audit logs" description="Traceable events for patient data access, role changes, prescriptions, billing operations, API activity, and sensitive exports." />
      <div className="overflow-hidden rounded-3xl border border-cyan-100 bg-white shadow-soft">
        {auditEvents.slice(0, 40).map((event) => (
          <article key={event.id} className="grid gap-3 border-b border-cyan-50 p-5 last:border-b-0 md:grid-cols-[1fr_1fr_auto]">
            <div>
              <p className="font-black">{event.action}</p>
              <p className="text-sm text-slate-500">{event.actor} · {event.module}</p>
            </div>
            <p className="text-sm text-slate-600">{event.timestamp}</p>
            <Badge tone={event.severity === "Critical" ? "red" : event.severity === "Review" ? "amber" : "slate"}>{event.severity}</Badge>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
