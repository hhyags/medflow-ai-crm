import { NextResponse } from "next/server";
import { createPrescription, getStore } from "@/lib/prototype-store";

export function GET() {
  const prescriptions = getStore().prescriptions;
  return NextResponse.json({ data: prescriptions, total: prescriptions.length });
}

export async function POST(request: Request) {
  const body = await request.json();
  const prescription = createPrescription({
    patientMrn: String(body.patientMrn ?? ""),
    medication: String(body.medication ?? ""),
    dosage: String(body.dosage ?? ""),
    note: body.note,
  });
  return NextResponse.json({ message: "Prescription created.", data: prescription }, { status: 201 });
}
