import Link from "next/link";
import { AppointmentsTable } from "@/components/data-table";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/stat-card";
import { AppShell } from "@/components/app-shell";
import { clinicalSignals } from "@/lib/mock-data";
import { productModules } from "@/lib/modules";
import { getStore } from "@/lib/prototype-store";
import { runConnectedDemoWorkflowAction } from "@/app/actions";

export default function DashboardPage() {
  const store = getStore();
  const waiting = store.appointments.filter((appointment) => appointment.status === "Waiting").length;
  const openLabOrders = store.labOrders.filter((order) => order.status !== "Reported").length;
  const pendingInvoices = store.invoices.filter((invoice) => invoice.status === "Pending").length;
  const metrics = [
    { label: "Appointments today", value: String(store.appointments.length), change: "+ live", tone: "cyan" },
    { label: "Patients waiting", value: String(waiting), change: "queue", tone: "green" },
    { label: "Open lab orders", value: String(openLabOrders), change: "active", tone: "amber" },
    { label: "Pending bills", value: String(pendingInvoices), change: "review", tone: "slate" },
  ];

  return (
    <AppShell>
      <PageHeader
        eyebrow="Command center"
        title="MedFlow operational dashboard"
        description="A role-aware landing surface for reception, doctors, admin, lab, pharmacy, billing, and AI-assisted follow-up workflows."
        action={
          <form action={runConnectedDemoWorkflowAction} className="flex flex-wrap gap-3">
            <button className="inline-flex min-h-12 cursor-pointer items-center rounded-2xl bg-med-600 px-5 py-3 font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">
              Run connected workflow
            </button>
            <Link href="/appointments" className="inline-flex min-h-12 cursor-pointer items-center rounded-2xl bg-heal-600 px-5 py-3 font-bold text-white hover:bg-heal-700 focus:outline-none focus:ring-4 focus:ring-emerald-200">Book appointment</Link>
          </form>
        }
      />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => <StatCard key={metric.label} {...metric} />)}
      </section>
      <section className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <div>
          <h2 className="mb-4 text-2xl font-black">Today’s appointment lifecycle</h2>
          <AppointmentsTable rows={store.appointments.slice(0, 8)} />
        </div>
        <div className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-black">AI clinical signals</h2>
          <div className="mt-5 space-y-4">
            {clinicalSignals.map((signal) => (
              <div key={signal.label} className="flex items-center justify-between rounded-2xl bg-cyan-50 p-4">
                <span className="font-semibold text-slate-700">{signal.label}</span>
                <span className="text-2xl font-black text-med-800">{signal.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {productModules.map((module) => {
          const Icon = module.icon;
          return (
            <Link key={module.title} href={module.href} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft transition hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-200">
              <Icon className="size-7 text-med-700" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-black">{module.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{module.description}</p>
            </Link>
          );
        })}
      </section>
    </AppShell>
  );
}
