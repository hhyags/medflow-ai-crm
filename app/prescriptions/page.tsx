import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { createPrescriptionAction } from "@/app/actions";
import { getStore } from "@/lib/prototype-store";

export default function PrescriptionsPage() {
  const { prescriptions } = getStore();

  return (
    <AppShell>
      <PageHeader eyebrow="Clinical workflow" title="Digital prescriptions" description="Medication authoring, dosage, interactions, pharmacy handoff, dispensing status, and printable prescription templates." />
      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <form action={createPrescriptionAction} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="patientMrn" className="text-sm font-bold text-slate-700">Patient MRN</label>
            <input id="patientMrn" name="patientMrn" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" defaultValue="P-10021" />
          </div>
          <div>
            <label htmlFor="medication" className="text-sm font-bold text-slate-700">Medication</label>
            <input id="medication" name="medication" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" defaultValue="Metformin" />
          </div>
          <div>
            <label htmlFor="dosage" className="text-sm font-bold text-slate-700">Dosage</label>
            <input id="dosage" name="dosage" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" defaultValue="500mg twice daily" />
          </div>
        </div>
        <label htmlFor="rx" className="mt-5 block text-sm font-bold text-slate-700">Prescription note</label>
        <textarea id="rx" name="note" rows={8} className="mt-3 w-full rounded-2xl border border-cyan-100 p-4 outline-none focus:ring-4 focus:ring-cyan-200" defaultValue={"Review blood sugar log in 14 days\nAI safety check: verify renal profile before refill"} />
        <button className="mt-4 min-h-12 cursor-pointer rounded-2xl bg-med-600 px-5 py-3 font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">Send to pharmacy</button>
      </form>
      <div className="space-y-3">
        {prescriptions.slice(0, 30).map((rx) => (
          <article key={rx.id} className="rounded-3xl border border-cyan-100 bg-white p-5 shadow-soft">
            <p className="font-black">{rx.medication} · {rx.dosage}</p>
            <p className="mt-1 text-sm text-slate-600">{rx.patient} · {rx.patientMrn} · {rx.status}</p>
            <p className="mt-2 text-sm text-slate-600">{rx.note}</p>
          </article>
        ))}
      </div>
      </section>
    </AppShell>
  );
}
