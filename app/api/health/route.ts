import { NextResponse } from "next/server";
import { getStore } from "@/lib/prototype-store";

export function GET() {
  const store = getStore();
  return NextResponse.json({
    status: "ok",
    service: "MedFlow AI CRM",
    modules: ["auth", "patients", "appointments", "emr", "billing", "analytics", "ai", "audit"],
    demoDatabase: {
      patients: store.patients.length,
      doctors: store.doctors.length,
      appointments: store.appointments.length,
      prescriptions: store.prescriptions.length,
      labReports: store.labOrders.length,
      invoices: store.invoices.length,
      notifications: store.notifications.length,
    },
    timestamp: new Date().toISOString(),
  });
}
