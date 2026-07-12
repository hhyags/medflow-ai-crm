import { WorkingCrmConsole } from "@/components/working-crm-console";
import type { DemoRole } from "@/lib/demo-auth";

const allowedRoles: DemoRole[] = [
  "Super Admin",
  "Hospital Admin",
  "Receptionist",
  "Doctor",
  "Nurse",
  "Laboratory Technician",
  "Pharmacist",
  "Billing Executive",
  "Patient",
];

export default async function CrmPage({ searchParams }: { searchParams: Promise<{ role?: string }> }) {
  const params = await searchParams;
  const role = allowedRoles.includes(params.role as DemoRole) ? (params.role as DemoRole) : "Super Admin";

  return <WorkingCrmConsole initialRole={role} />;
}
