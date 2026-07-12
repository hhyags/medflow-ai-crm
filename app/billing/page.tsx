import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { createInvoiceAction } from "@/app/actions";
import { getStore } from "@/lib/prototype-store";

export default function BillingPage() {
  const { invoices } = getStore();
  const revenue = invoices.filter((invoice) => invoice.status === "Paid").reduce((sum, invoice) => sum + invoice.amount, 0);
  const pending = invoices.filter((invoice) => invoice.status === "Pending").length;

  return (
    <AppShell>
      <PageHeader eyebrow="Billing" title="Invoices, payments, and claims" description="Billable services, invoice generation, payment tracking, insurance metadata, refunds, and reports." />
      <section className="grid gap-6 xl:grid-cols-[0.65fr_1.35fr]">
        <form action={createInvoiceAction} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-black">Create invoice</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="patientMrn" className="text-sm font-bold text-slate-700">Patient MRN</label>
              <input id="patientMrn" name="patientMrn" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="P-10021" />
            </div>
            <div>
              <label htmlFor="amount" className="text-sm font-bold text-slate-700">Amount</label>
              <input id="amount" name="amount" type="number" min="1" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="1800" />
            </div>
            <div>
              <label htmlFor="description" className="text-sm font-bold text-slate-700">Description</label>
              <input id="description" name="description" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="Consultation fees" />
            </div>
            <button className="min-h-12 w-full cursor-pointer rounded-2xl bg-med-600 px-5 py-3 font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">Create invoice</button>
          </div>
        </form>
        <div className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <div className="grid gap-4 md:grid-cols-3">
          {["Revenue today", "Pending invoices", "Insurance reviews"].map((label, index) => (
            <div key={label} className="rounded-2xl bg-cyan-50 p-5">
              <p className="text-sm font-semibold text-slate-600">{label}</p>
              <p className="mt-3 text-3xl font-black">{[`₹${revenue}`, String(pending), "5"][index]}</p>
            </div>
          ))}
          </div>
          <div className="mt-6 space-y-3">
            {invoices.slice(0, 35).map((invoice) => (
              <article key={invoice.id} className="rounded-2xl bg-cyan-50 p-4">
                <p className="font-black">{invoice.id} · ₹{invoice.amount}</p>
                <p className="text-sm text-slate-600">{invoice.patient} · {invoice.description} · {invoice.status}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
