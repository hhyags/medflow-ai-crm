import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { getStore } from "@/lib/prototype-store";

export default function NurseDashboardPage() {
  const { patients, appointments, nurses } = getStore();
  const assignedPatients = patients.filter((_, index) => index % 8 === 0).slice(0, 12);
  const checkedIn = appointments.filter((appointment) => appointment.status === "Checked in").slice(0, 8);

  return (
    <AppShell>
      <PageHeader
        eyebrow="Nurse dashboard"
        title="Vitals and medication schedule"
        description="Assigned patients, vitals queue, medication schedule, care notes, and doctor handoff support."
      />
      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Nurses on duty", nurses.length],
          ["Assigned patients", assignedPatients.length],
          ["Vitals pending", checkedIn.length],
        ].map(([label, value]) => (
          <article key={label} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <p className="text-sm font-bold uppercase tracking-wide text-med-700">{label}</p>
            <p className="mt-4 text-4xl font-black">{value}</p>
          </article>
        ))}
      </section>
      <section className="mt-8 grid gap-6 xl:grid-cols-2">
        <article className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-black">Assigned patients</h2>
          <div className="mt-5 space-y-3">
            {assignedPatients.map((patient) => (
              <div key={patient.id} className="rounded-2xl bg-cyan-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-black">{patient.name}</p>
                  <Badge tone={patient.risk}>{patient.risk}</Badge>
                </div>
                <p className="mt-1 text-sm text-slate-600">{patient.condition} · {patient.assignedDoctor}</p>
              </div>
            ))}
          </div>
        </article>
        <article className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-black">Vitals queue</h2>
          <div className="mt-5 space-y-3">
            {checkedIn.map((appointment) => (
              <div key={appointment.id} className="rounded-2xl bg-cyan-50 p-4">
                <p className="font-black">{appointment.patient}</p>
                <p className="mt-1 text-sm text-slate-600">Token {appointment.id} · {appointment.time} · BP, pulse, temperature pending</p>
              </div>
            ))}
          </div>
        </article>
      </section>
    </AppShell>
  );
}
