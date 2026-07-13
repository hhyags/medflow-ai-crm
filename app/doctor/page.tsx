import { CalendarDays, FileText, FlaskConical, Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { PortalMetricCard, PortalPanel } from "@/components/portal-card";
import { completeConsultationAction } from "@/app/actions";
import { getStore } from "@/lib/prototype-store";

export default function DoctorDashboardPage() {
  const { appointments, patients, prescriptions, labOrders } = getStore();
  const currentAppointment = appointments.find((item) => item.status === "Waiting" || item.status === "In consultation") ?? appointments[0];
  const currentPatient = patients.find((item) => item.id === currentAppointment?.patientId) ?? patients[0];

  return (
    <AppShell>
      <PageHeader
        eyebrow="Doctor portal"
        title="Consultation workspace"
        description="A clinical workspace for assigned appointments, patient timeline, treatment notes, prescriptions, lab requests, and follow-up decisions."
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <PortalMetricCard label="Previous prescriptions" value={prescriptions.length} helper="clinical history" icon={FileText} />
        <PortalMetricCard label="Lab reports" value={labOrders.length} helper="review queue" icon={FlaskConical} tone="amber" />
        <PortalMetricCard label="Today's appointments" value={appointments.length} helper="schedule" icon={CalendarDays} />
        <PortalMetricCard label="High-risk patients" value={patients.filter((item) => item.risk === "High").length} helper="priority" icon={Users} tone="red" />
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <form action={completeConsultationAction} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <Badge tone="cyan">Active consultation</Badge>
          <h2 className="mt-4 text-2xl font-black">{currentPatient?.name ?? "No patient selected"}</h2>
          <p className="mt-2 text-sm text-slate-600">{currentPatient?.condition}</p>
          <input type="hidden" name="patientId" value={currentPatient?.id ?? ""} />
          <input type="hidden" name="appointmentId" value={currentAppointment?.id ?? ""} />
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="diagnosis" className="text-sm font-bold text-slate-700">Diagnosis note</label>
              <input id="diagnosis" name="diagnosis" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="Doctor-approved clinical note" />
            </div>
            <div>
              <label htmlFor="treatmentNotes" className="text-sm font-bold text-slate-700">Treatment notes</label>
              <textarea id="treatmentNotes" name="treatmentNotes" required rows={5} className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="Treatment notes and advice" />
            </div>
            <div>
              <label htmlFor="followUpDate" className="text-sm font-bold text-slate-700">Follow-up date</label>
              <input id="followUpDate" name="followUpDate" type="date" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" />
            </div>
            <button className="min-h-12 w-full rounded-2xl bg-med-600 px-5 py-3 font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">Complete consultation</button>
          </div>
        </form>

        <PortalPanel title="Clinical summary" description="Relevant context for the selected appointment.">
          <div className="grid gap-3 md:grid-cols-2">
            {[
              `Condition: ${currentPatient?.condition}`,
              `Risk level: ${currentPatient?.risk}`,
              `Assigned doctor: ${currentPatient?.assignedDoctor}`,
              `Last visit: ${currentPatient?.lastVisit}`,
            ].map((item) => (
              <div key={item} className="rounded-2xl bg-cyan-50 p-4 text-sm font-bold text-med-900">{item}</div>
            ))}
          </div>
        </PortalPanel>
      </section>
    </AppShell>
  );
}
