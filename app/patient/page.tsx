import Link from "next/link";
import { CalendarDays, CreditCard, FileText } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { PortalListItem, PortalMetricCard, PortalPanel } from "@/components/portal-card";
import { getStore } from "@/lib/prototype-store";

export default function PatientDashboardPage() {
  const { patients, appointments, prescriptions, labOrders, invoices, notifications } = getStore();
  const patient = patients[0];
  const patientAppointments = appointments.filter((item) => item.patientId === patient.id);
  const patientPrescriptions = prescriptions.filter((item) => item.patientId === patient.id);
  const patientBills = invoices.filter((item) => item.patientId === patient.id);

  return (
    <AppShell>
      <PageHeader
        eyebrow="Patient dashboard"
        title="Patient self-service portal"
        description="A polished patient-only view for appointments, history, prescriptions, lab reports, bills, reminders, emergency contact, and profile access."
        action={<Link href="/appointments" className="inline-flex min-h-12 items-center rounded-2xl bg-med-600 px-5 py-3 font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">Book appointment</Link>}
      />

      <section className="grid gap-4 md:grid-cols-3">
        <PortalMetricCard label="Appointments" value={patientAppointments.length} helper="self-service" icon={CalendarDays} />
        <PortalMetricCard label="Prescriptions" value={patientPrescriptions.length} helper="doctor approved" icon={FileText} tone="green" />
        <PortalMetricCard label="Bills" value={patientBills.length} helper="payment view" icon={CreditCard} tone="amber" />
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-2">
        <PortalPanel title={patient.name} description={`${patient.condition} · ${patient.age} · ${patient.gender}`}>
          <div className="rounded-2xl bg-cyan-50 p-5">
            <p className="text-sm font-bold uppercase tracking-wide text-med-700">Assigned doctor</p>
            <p className="mt-2 text-xl font-black">{patient.assignedDoctor}</p>
            <p className="mt-2 text-sm text-slate-600">Emergency contact, allergies, blood group, and history are available in the full profile.</p>
          </div>
          <Link href={`/patients/${patient.id}`} className="mt-5 inline-flex min-h-11 items-center rounded-2xl bg-med-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">Open medical history</Link>
        </PortalPanel>

        <PortalPanel title="Recent messages" description="Appointment, report, billing, and medicine reminders.">
          <div className="space-y-3">
            {notifications.slice(0, 4).map((item) => (
              <PortalListItem key={item.id} title={item.template} meta={`${item.channel} · ${item.status}`} status={item.status} />
            ))}
          </div>
        </PortalPanel>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {labOrders.slice(0, 4).map((order) => (
          <PortalListItem key={order.id} title={order.testName} meta={`${order.status} · ${order.resultSummary ?? "Report pending"}`} status={order.status} />
        ))}
      </section>
    </AppShell>
  );
}
