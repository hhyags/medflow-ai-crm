import Link from "next/link";
import { CalendarDays, CreditCard, Users } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { AppointmentsTable, PatientsTable } from "@/components/data-table";
import { PageHeader } from "@/components/page-header";
import { PortalMetricCard, PortalPanel } from "@/components/portal-card";
import { getStore } from "@/lib/prototype-store";

export default function ReceptionDashboardPage() {
  const { patients, appointments, invoices } = getStore();
  const waiting = appointments.filter((item) => item.status === "Waiting");
  const unpaid = invoices.filter((item) => item.status === "Pending");

  return (
    <AppShell>
      <PageHeader
        eyebrow="Reception portal"
        title="Front desk workflow center"
        description="A polished front-desk portal for patient registration, appointment booking, walk-ins, token queue, check-in, billing status, and patient search."
        action={<Link href="/appointments" className="inline-flex min-h-12 items-center rounded-2xl bg-heal-600 px-5 py-3 font-bold text-white hover:bg-heal-700 focus:outline-none focus:ring-4 focus:ring-emerald-200">Book appointment</Link>}
      />
      <section className="grid gap-4 md:grid-cols-3">
        <PortalMetricCard label="Queue tokens" value={waiting.length} helper="front desk" icon={CalendarDays} />
        <PortalMetricCard label="Registered patients" value={patients.length} helper="search ready" icon={Users} tone="green" />
        <PortalMetricCard label="Pending billing" value={unpaid.length} helper="handoff" icon={CreditCard} tone="amber" />
      </section>
      <section className="mt-8 grid gap-8 xl:grid-cols-2">
        <PortalPanel title="Queue management" description="Today’s appointment and check-in queue.">
          <AppointmentsTable rows={appointments.slice(0, 12)} />
        </PortalPanel>
        <PortalPanel title="Patient search preview" description="Fast access to registration and patient profile data.">
          <PatientsTable rows={patients.slice(0, 4)} />
        </PortalPanel>
      </section>
    </AppShell>
  );
}
