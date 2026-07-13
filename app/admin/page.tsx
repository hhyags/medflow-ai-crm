import { Activity, Building2, IndianRupee, Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { PortalMetricCard, PortalPanel } from "@/components/portal-card";
import { getStore } from "@/lib/prototype-store";
import { roles } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  const store = getStore();
  const revenue = store.invoices.filter((item) => item.status === "Paid").reduce((sum, item) => sum + item.amount, 0);
  const staffTotal = store.doctors.length + store.nurses.length + store.receptionists.length + store.laboratoryStaff.length + store.pharmacists.length + store.billingStaff.length;

  return (
    <AppShell>
      <PageHeader
        eyebrow="Admin portal"
        title="Hospital operations overview"
        description="An executive view for departments, doctors, receptionists, patients, permissions, revenue, analytics, hospital settings, audit logs, and reports."
      />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <PortalMetricCard label="Patients" value={store.patients.length} helper="registered" icon={Users} />
        <PortalMetricCard label="Appointments" value={store.appointments.length} helper="scheduled" icon={Activity} />
        <PortalMetricCard label="Revenue" value={`Rs. ${revenue}`} helper="paid" icon={IndianRupee} tone="green" />
        <PortalMetricCard label="Staff" value={staffTotal} helper="active" icon={Building2} />
      </section>
      <section className="mt-8 grid gap-6 xl:grid-cols-2">
        <PortalPanel title="Hospital structure" description="Branches, departments, and audit readiness.">
          <div className="grid gap-3 md:grid-cols-2">
            {[...store.branches.map((branch) => `${branch.name} · ${branch.address}`), `${store.departments.length} departments`, `${store.auditEvents.length} audit events`].map((item) => (
              <div key={item} className="rounded-2xl bg-cyan-50 p-4 font-bold text-med-900">{item}</div>
            ))}
          </div>
        </PortalPanel>
        <PortalPanel title="Role coverage" description="Demo access matrix for hospital portals.">
          <div className="grid gap-3 md:grid-cols-2">
            {roles.map((role) => <div key={role} className="rounded-2xl bg-cyan-50 p-4 font-bold text-med-900">{role}</div>)}
          </div>
        </PortalPanel>
      </section>
    </AppShell>
  );
}
