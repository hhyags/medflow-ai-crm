import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { AppointmentsTable, PatientsTable } from "@/components/data-table";
import { PageHeader } from "@/components/page-header";
import { getStore } from "@/lib/prototype-store";

export default function ReceptionDashboardPage() {
  const { patients, appointments, invoices } = getStore();
  const waiting = appointments.filter((item) => item.status === "Waiting");
  const unpaid = invoices.filter((item) => item.status === "Pending");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Reception dashboard"
        title="Front desk workflow center"
        description="Patient registration, appointment booking, walk-ins, token queue, check-in, billing status, and patient search."
        action={<Link href="/appointments" className="inline-flex min-h-12 cursor-pointer items-center rounded-2xl bg-heal-600 px-5 py-3 font-bold text-white hover:bg-heal-700 focus:outline-none focus:ring-4 focus:ring-emerald-200">Book appointment</Link>}
      />
      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Queue tokens", waiting.length],
          ["Registered patients", patients.length],
          ["Pending billing", unpaid.length],
        ].map(([label, value]) => (
          <article key={label} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <p className="text-sm font-bold uppercase tracking-wide text-med-700">{label}</p>
            <p className="mt-4 text-4xl font-black">{value}</p>
          </article>
        ))}
      </section>
      <section className="mt-8 grid gap-8 xl:grid-cols-2">
        <div>
          <h2 className="mb-4 text-2xl font-black">Queue management</h2>
          <AppointmentsTable rows={appointments.slice(0, 12)} />
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-black">Patient search preview</h2>
          <PatientsTable rows={patients.slice(0, 4)} />
        </div>
      </section>
    </AppShell>
  );
}
