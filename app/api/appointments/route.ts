import { NextResponse } from "next/server";
import { createAppointment, getStore } from "@/lib/prototype-store";

export function GET() {
  const appointments = getStore().appointments;
  return NextResponse.json({
    data: appointments,
    page: 1,
    pageSize: appointments.length,
    total: appointments.length,
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const appointment = createAppointment({
    patient: String(body.patient ?? ""),
    clinician: String(body.clinician ?? ""),
    time: String(body.time ?? ""),
    department: body.department,
  });

  return NextResponse.json(
    {
      message: "Appointment booking created.",
      data: appointment,
    },
    { status: 201 }
  );
}
