import { ClipboardList, HeartPulse, Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { PortalListItem, PortalMetricCard, PortalPanel } from "@/components/portal-card";
import { getStore } from "@/lib/prototype-store";

export default function NurseDashboardPage() {
  const { patients, appointments, nurses } = getStore();
  const assignedPatients = patients.filter((_, index) => index % 8 === 0).slice(0, 12);
  const checkedIn = appointments.filter((appointment) => appointment.status === "Checked in").slice(0, 8);

  return (
    <AppShell>
      <PageHeader
        eyebrow="Nurse portal"
        title="Vitals and care coordination"
        description="A nursing workspace for assigned patients, vitals queue, medication schedule, care notes, and doctor handoff support."
      />
      <section className="grid gap-4 md:grid-cols-3">
        <PortalMetricCard label="Nurses on duty" value={nurses.length} helper="staffing" icon={Users} />
        <PortalMetricCard label="Assigned patients" value={assignedPatients.length} helper="care list" icon={ClipboardList} tone="green" />
        <PortalMetricCard label="Vitals pending" value={checkedIn.length} helper="queue" icon={HeartPulse} tone="amber" />
      </section>
      <section className="mt-8 grid gap-6 xl:grid-cols-2">
        <PortalPanel title="Assigned patients" description="Patients currently visible to nursing staff.">
          <div className="space-y-3">
            {assignedPatients.map((patient) => (
              <article key={patient.id} className="rounded-2xl bg-cyan-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black">{patient.name}</p>
                  <Badge tone={patient.risk}>{patient.risk}</Badge>
                </div>
                <p className="mt-1 text-sm text-slate-600">{patient.condition} · {patient.assignedDoctor}</p>
              </article>
            ))}
          </div>
        </PortalPanel>
        <PortalPanel title="Vitals queue" description="Check-in patients waiting for BP, pulse, temperature, and nursing note.">
          <div className="space-y-3">
            {checkedIn.map((appointment) => (
              <PortalListItem key={appointment.id} title={appointment.patient} meta={`Token ${appointment.id} · ${appointment.time} · BP, pulse, temperature pending`} status={appointment.status} />
            ))}
          </div>
        </PortalPanel>
      </section>
    </AppShell>
  );
}
