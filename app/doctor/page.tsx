import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { completeConsultationAction } from "@/app/actions";
import { getStore } from "@/lib/prototype-store";

export default function DoctorDashboardPage() {
  const { appointments, patients, prescriptions, labOrders } = getStore();
  const currentAppointment = appointments.find((item) => item.status === "Waiting" || item.status === "In consultation") ?? appointments[0];
  const currentPatient = patients.find((item) => item.id === currentAppointment?.patientId) ?? patients[0];

  return (
    <AppShell>
      <PageHeader eyebrow="Doctor dashboard" title="Consultation workspace" description="Today’s appointments, medical history, diagnosis, treatment notes, prescription, lab reports, follow-up, and patient timeline." />
      <section className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <form action={completeConsultationAction} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <Badge tone="cyan">Active consultation</Badge>
          <h2 className="mt-4 text-2xl font-black">{currentPatient?.name ?? "No patient selected"}</h2>
          <input type="hidden" name="patientId" value={currentPatient?.id ?? ""} />
          <input type="hidden" name="appointmentId" value={currentAppointment?.id ?? ""} />
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="diagnosis" className="text-sm font-bold text-slate-700">Diagnosis</label>
              <input id="diagnosis" name="diagnosis" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="Clinical diagnosis" />
            </div>
            <div>
              <label htmlFor="treatmentNotes" className="text-sm font-bold text-slate-700">Treatment notes</label>
              <textarea id="treatmentNotes" name="treatmentNotes" required rows={5} className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="Treatment notes and advice" />
            </div>
            <div>
              <label htmlFor="followUpDate" className="text-sm font-bold text-slate-700">Follow-up date</label>
              <input id="followUpDate" name="followUpDate" type="date" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" />
            </div>
            <button className="min-h-12 w-full cursor-pointer rounded-2xl bg-med-600 px-5 py-3 font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">Complete consultation</button>
          </div>
        </form>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Previous prescriptions", prescriptions.length],
            ["Lab reports", labOrders.length],
            ["Today’s appointments", appointments.length],
            ["High-risk patients", patients.filter((item) => item.risk === "High").length],
          ].map(([label, value]) => (
            <article key={label} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
              <p className="text-sm font-bold uppercase tracking-wide text-med-700">{label}</p>
              <p className="mt-4 text-4xl font-black">{value}</p>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
