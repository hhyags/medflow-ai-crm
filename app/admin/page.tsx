import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { getStore } from "@/lib/prototype-store";
import { roles } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  const store = getStore();
  const revenue = store.invoices.filter((item) => item.status === "Paid").reduce((sum, item) => sum + item.amount, 0);
  const staffTotal = store.doctors.length + store.nurses.length + store.receptionists.length + store.laboratoryStaff.length + store.pharmacists.length + store.billingStaff.length;

  return (
    <AppShell>
      <PageHeader eyebrow="Admin dashboard" title="Hospital operations overview" description="Departments, doctors, receptionists, patients, permissions, revenue, analytics, hospital settings, audit logs, and reports." />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Patients", store.patients.length],
          ["Appointments", store.appointments.length],
          ["Revenue", `₹${revenue}`],
          ["Staff", staffTotal],
        ].map(([label, value]) => (
          <article key={label} className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
            <p className="text-sm font-bold uppercase tracking-wide text-med-700">{label}</p>
            <p className="mt-4 text-4xl font-black">{value}</p>
          </article>
        ))}
      </section>
      <section className="mt-8 rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
        <h2 className="text-2xl font-black">Hospital structure</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[...store.branches.map((branch) => `${branch.name} · ${branch.address}`), `${store.departments.length} departments`, `${store.auditEvents.length} audit events`].map((item) => (
            <div key={item} className="rounded-2xl bg-cyan-50 p-4 font-bold text-med-900">{item}</div>
          ))}
        </div>
      </section>
      <section className="mt-8 rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
        <h2 className="text-2xl font-black">Role coverage</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-5">
          {roles.map((role) => <div key={role} className="rounded-2xl bg-cyan-50 p-4 font-bold text-med-900">{role}</div>)}
        </div>
      </section>
    </AppShell>
  );
}
