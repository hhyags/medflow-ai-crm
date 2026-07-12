import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { getStore } from "@/lib/prototype-store";

export default function AnalyticsPage() {
  const store = getStore();
  const paidRevenue = store.invoices.filter((invoice) => invoice.status === "Paid").reduce((sum, invoice) => sum + invoice.amount, 0);
  const highRisk = store.patients.filter((patient) => patient.risk === "High").length;
  const completedLabs = store.labOrders.filter((order) => order.status === "Reported").length;

  return (
    <AppShell>
      <PageHeader eyebrow="Analytics + AI" title="Care intelligence dashboard" description="Trend cards and AI suggestions for patient flow, clinical risk, revenue leakage, and follow-up gaps." />
      <section className="mb-8 grid gap-4 md:grid-cols-4">
        {[
          ["Patients", store.patients.length],
          ["Revenue", `₹${paidRevenue}`],
          ["High-risk", highRisk],
          ["Completed labs", completedLabs],
        ].map(([label, value]) => (
          <article key={label} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <p className="text-sm font-bold uppercase tracking-wide text-med-700">{label}</p>
            <p className="mt-4 text-3xl font-black">{value}</p>
          </article>
        ))}
      </section>
      <section className="grid gap-4 lg:grid-cols-3">
        {["Patient flow trend", "Risk distribution", "Revenue by department"].map((chart, index) => (
          <article key={chart} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <h2 className="text-xl font-black">{chart}</h2>
            <div className="mt-6 flex h-48 items-end gap-3 rounded-2xl bg-cyan-50 p-4" aria-label={`${chart} placeholder chart`}>
              {[42, 70, 55, 92, 68, 84].map((height, i) => (
                <span key={`${chart}-${i}`} className="flex-1 rounded-t-xl bg-med-600" style={{ height: `${height + index * 2}%` }} />
              ))}
            </div>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
