import { AlertTriangle, Package, Pill } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { PortalListItem, PortalMetricCard } from "@/components/portal-card";
import { getStore } from "@/lib/prototype-store";

export default function PharmacyPage() {
  const { prescriptions } = getStore();
  const pending = prescriptions.filter((item) => item.status !== "Dispensed").length;

  return (
    <AppShell>
      <PageHeader eyebrow="Pharmacy portal" title="Inventory and dispensing" description="A pharmacy workspace for prescription queue, medicine inventory, dispensing records, refill workflows, and expiry/stock alerts." />
      <section className="grid gap-4 md:grid-cols-3">
        <PortalMetricCard label="Prescription queue" value={pending} helper="waiting" icon={Pill} tone="amber" />
        <PortalMetricCard label="Low stock" value="6" helper="reorder" icon={AlertTriangle} tone="red" />
        <PortalMetricCard label="Dispensed today" value={prescriptions.filter((rx) => rx.status === "Dispensed").length} helper="completed" icon={Package} tone="green" />
      </section>
      <section className="mt-8 space-y-3 rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
        {prescriptions.slice(0, 40).map((rx) => (
          <PortalListItem key={rx.id} title={rx.medication} meta={`${rx.patient} · ${rx.patientMrn} · ${rx.dosage}`} status={rx.status} />
        ))}
      </section>
    </AppShell>
  );
}
