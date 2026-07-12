import { AppShell } from "@/components/app-shell";
import { PatientsTable } from "@/components/data-table";
import { PageHeader } from "@/components/page-header";
import { createPatientAction } from "@/app/actions";
import { getStore } from "@/lib/prototype-store";

export default function PatientsPage() {
  const { patients } = getStore();

  return (
    <AppShell>
      <PageHeader
        eyebrow="Patient portal + reception"
        title="Patient registry"
        description="Registration, demographics, risk visibility, assigned doctor, visit history, and the starting point for EMR, billing, notifications, and reports."
      />
      <section className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <form action={createPatientAction} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
          <h2 className="text-2xl font-black">Register patient</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Server-action backed form ready to connect to the patient database service.</p>
          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="name" className="text-sm font-bold text-slate-700">Full name</label>
              <input id="name" name="name" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="Patient name" />
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-bold text-slate-700">Phone</label>
              <input id="phone" name="phone" required className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="+91..." />
            </div>
            <div>
              <label htmlFor="condition" className="text-sm font-bold text-slate-700">Reason for visit</label>
              <textarea id="condition" name="condition" required rows={4} className="mt-2 w-full rounded-2xl border border-cyan-100 px-4 py-3 outline-none focus:ring-4 focus:ring-cyan-200" placeholder="Short clinical or reception note" />
            </div>
            <button className="min-h-12 w-full cursor-pointer rounded-2xl bg-med-600 px-5 py-3 font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">Save patient</button>
          </div>
        </form>
        <PatientsTable rows={patients.slice(0, 20)} />
      </section>
    </AppShell>
  );
}
