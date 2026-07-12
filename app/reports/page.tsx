import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { getStore } from "@/lib/prototype-store";

export default function ReportsPage() {
  const store = getStore();
  const reports = [
    ["Daily appointment report", `${store.appointments.length} appointment records`],
    ["Clinical workload", `${store.doctors.length} doctors, ${store.patients.length} patients`],
    ["Billing summary", `${store.invoices.length} invoices`],
    ["Inventory variance", `${store.inventory.length} inventory items`],
    ["Laboratory turnaround", `${store.labOrders.length} lab reports`],
    ["Notification delivery", `${store.notifications.length} messages`],
  ];

  return (
    <AppShell>
      <PageHeader eyebrow="Reports" title="Operational reporting" description="Printable and export-ready summaries for appointments, billing, clinical activity, inventory, QA, and audit review." />
      <section className="grid gap-4 md:grid-cols-2">
        {reports.map(([report, summary]) => (
          <article key={report} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <h2 className="text-xl font-black">{report}</h2>
            <p className="mt-2 text-sm text-slate-600">{summary}</p>
            <p className="mt-2 text-sm text-slate-600">Export: PDF, CSV, dashboard widget.</p>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
