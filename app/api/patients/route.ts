import { NextResponse } from "next/server";
import { createPatient, getStore } from "@/lib/prototype-store";

export function GET() {
  const patients = getStore().patients;
  return NextResponse.json({
    data: patients,
    page: 1,
    pageSize: patients.length,
    total: patients.length,
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const patient = createPatient({
    name: String(body.name ?? ""),
    phone: String(body.phone ?? ""),
    condition: String(body.condition ?? "General registration"),
    gender: body.gender,
    age: body.age,
  });

  return NextResponse.json(
    {
      message: "Patient registration created.",
      data: patient,
    },
    { status: 201 }
  );
}
