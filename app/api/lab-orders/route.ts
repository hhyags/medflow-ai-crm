import { NextResponse } from "next/server";
import { createLabOrder, getStore } from "@/lib/prototype-store";

export function GET() {
  const labOrders = getStore().labOrders;
  return NextResponse.json({ data: labOrders, total: labOrders.length });
}

export async function POST(request: Request) {
  const body = await request.json();
  const labOrder = createLabOrder({
    patientMrn: String(body.patientMrn ?? ""),
    testName: String(body.testName ?? ""),
    abnormal: Boolean(body.abnormal),
    resultSummary: body.resultSummary,
  });
  return NextResponse.json({ message: "Lab order created.", data: labOrder }, { status: 201 });
}
