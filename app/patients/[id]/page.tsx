import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { getStore } from "@/lib/prototype-store";

export const dynamic = "force-dynamic";

export default async function PatientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { patients, appointments, prescriptions, labOrders, invoices, notifications } = getStore();
  const patient = patients.find((item) => item.id === id);

  if (!patient) {
    notFound();
  }

  return (
    <AppShell>
      <PageHeader
        eyebrow={patient.id}
        title={patient.name}
        description="Patient profile overview with linked care timeline, risk level, doctor assignment, EMR, billing, and communication history."
      />
      <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <article className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <Badge tone={patient.risk}>{patient.risk} risk</Badge>
          <dl className="mt-6 space-y-4">
            {[
              ["Age", String(patient.age)],
              ["Gender", patient.gender],
              ["Phone", patient.phone],
              ["Assigned doctor", patient.assignedDoctor],
              ["Last visit", patient.lastVisit],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-cyan-50 p-4">
                <dt className="text-xs font-bold uppercase tracking-wide text-med-800">{label}</dt>
                <dd className="mt-1 font-semibold text-slate-800">{value}</dd>
              </div>
            ))}
          </dl>
        </article>
        <article className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-black">Care timeline</h2>
          <div className="mt-5 space-y-4">
            {[
              "Registration completed",
              ...appointments.filter((item) => item.patientId === patient.id).map((item) => `Appointment ${item.id}: ${item.status}`),
              ...prescriptions.filter((item) => item.patientId === patient.id).map((item) => `Prescription ${item.id}: ${item.medication}`),
              ...labOrders.filter((item) => item.patientId === patient.id).map((item) => `Lab ${item.id}: ${item.testName}`),
              ...invoices.filter((item) => item.patientId === patient.id).map((item) => `Invoice ${item.id}: ${item.status}`),
              ...notifications.filter((item) => item.patientId === patient.id).map((item) => `Notification ${item.id}: ${item.template}`),
              patient.condition,
            ].map((item, index) => (
              <div key={item} className="flex gap-4 rounded-2xl bg-cyan-50 p-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-med-600 text-sm font-black text-white">{index + 1}</span>
                <p className="font-semibold text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </article>
      </section>
    </AppShell>
  );
}
