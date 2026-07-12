import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { getStore } from "@/lib/prototype-store";

export default function PatientDashboardPage() {
  const { patients, appointments, prescriptions, labOrders, invoices, notifications } = getStore();
  const patient = patients[0];

  return (
    <AppShell>
      <PageHeader eyebrow="Patient dashboard" title="Patient self-service portal" description="Appointments, history, prescriptions, lab reports, bills, medicine reminders, family members, emergency contact, and profile." />
      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Appointments", appointments.filter((item) => item.patientId === patient.id).length],
          ["Prescriptions", prescriptions.filter((item) => item.patientId === patient.id).length],
          ["Bills", invoices.filter((item) => item.patientId === patient.id).length],
        ].map(([label, value]) => (
          <article key={label} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <p className="text-sm font-bold uppercase tracking-wide text-med-700">{label}</p>
            <p className="mt-4 text-4xl font-black">{value}</p>
          </article>
        ))}
      </section>
      <section className="mt-8 grid gap-6 xl:grid-cols-2">
        <article className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-black">{patient.name}</h2>
          <p className="mt-2 text-sm text-slate-600">{patient.condition}</p>
          <Link href={`/patients/${patient.id}`} className="mt-5 inline-flex min-h-11 cursor-pointer items-center rounded-2xl bg-med-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">Open medical history</Link>
        </article>
        <article className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-black">Recent messages</h2>
          <div className="mt-4 space-y-3">
            {notifications.slice(0, 4).map((item) => (
              <div key={item.id} className="rounded-2xl bg-cyan-50 p-4">
                <p className="font-semibold">{item.template}</p>
                <p className="text-sm text-slate-600">{item.channel} · {item.status}</p>
              </div>
            ))}
          </div>
        </article>
      </section>
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {labOrders.slice(0, 4).map((order) => (
          <article key={order.id} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <h2 className="text-xl font-black">{order.testName}</h2>
            <p className="mt-2 text-sm text-slate-600">{order.status} · {order.resultSummary ?? "Report pending"}</p>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
