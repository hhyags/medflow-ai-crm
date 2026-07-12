import { NextResponse } from "next/server";
import { createInvoice, getStore } from "@/lib/prototype-store";

export function GET() {
  const invoices = getStore().invoices;
  return NextResponse.json({ data: invoices, total: invoices.length, currency: "INR" });
}

export async function POST(request: Request) {
  const body = await request.json();
  const invoice = createInvoice({
    patientMrn: String(body.patientMrn ?? ""),
    amount: Number(body.amount ?? 0),
    description: String(body.description ?? "Clinical services"),
    status: body.status,
  });
  return NextResponse.json({ message: "Invoice created.", data: invoice }, { status: 201 });
}
