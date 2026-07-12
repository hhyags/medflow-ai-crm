import { AppShell } from "@/components/app-shell";
import { Badge } from "@/components/badge";
import { PageHeader } from "@/components/page-header";
import { createLabOrderAction } from "@/app/actions";
import { getStore } from "@/lib/prototype-store";

export default function LaboratoryPage() {
  const { labOrders } = getStore();

  return (
    <AppShell>
      <PageHeader eyebrow="Laboratory" title="Lab orders and results" description="Order intake, specimen state, result upload, abnormal result flags, doctor notification, and patient report access." />
      <section className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
        <form action={createLabOrderAction} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-black">Create lab order</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="patientMrn" className="text-sm font-bold text-slate-700">Patient MRN</label>
              <input id="patientMrn" name="patientMrn" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="P-10021" />
            </div>
            <div>
              <label htmlFor="testName" className="text-sm font-bold text-slate-700">Test name</label>
              <input id="testName" name="testName" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="CBC" />
            </div>
            <button className="min-h-12 w-full cursor-pointer rounded-2xl bg-med-600 px-5 py-3 font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">Create order</button>
          </div>
        </form>
        <div className="grid gap-4 md:grid-cols-2">
          {labOrders.slice(0, 30).map((order) => (
            <article key={order.id} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
              <Badge tone={order.abnormal ? "red" : "cyan"}>{order.abnormal ? "Abnormal flag" : order.status}</Badge>
              <h2 className="mt-4 text-xl font-black">{order.testName}</h2>
              <p className="mt-2 text-sm text-slate-600">{order.patient} · {order.patientMrn}</p>
              <p className="mt-2 text-sm text-slate-600">{order.resultSummary ?? "Connected to EMR, notifications, and audit trail."}</p>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
