import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { getStore } from "@/lib/prototype-store";

export default function PharmacyPage() {
  const { prescriptions } = getStore();
  const pending = prescriptions.filter((item) => item.status !== "Dispensed").length;

  return (
    <AppShell>
      <PageHeader eyebrow="Pharmacy" title="Inventory and dispensing" description="Prescription queue, medication inventory, dispensing records, refill workflows, and stock alerts." />
      <section className="grid gap-4 md:grid-cols-3">
        {["Prescription queue", "Low stock", "Dispensed today"].map((item, index) => (
          <article key={item} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <p className="text-sm font-bold uppercase tracking-wide text-med-700">{item}</p>
            <p className="mt-4 text-4xl font-black">{[pending, 6, prescriptions.filter((rx) => rx.status === "Dispensed").length][index]}</p>
          </article>
        ))}
      </section>
      <section className="mt-8 overflow-hidden rounded-3xl border border-cyan-100 bg-white shadow-soft">
        {prescriptions.slice(0, 40).map((rx) => (
          <article key={rx.id} className="grid gap-3 border-b border-cyan-50 p-5 last:border-b-0 md:grid-cols-[1fr_1fr_auto]">
            <div>
              <p className="font-black">{rx.medication}</p>
              <p className="text-sm text-slate-500">{rx.patient} · {rx.patientMrn}</p>
            </div>
            <p className="text-sm text-slate-600">{rx.dosage}</p>
            <p className="text-sm font-bold text-med-700">{rx.status}</p>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
