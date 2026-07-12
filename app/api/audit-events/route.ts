import { NextResponse } from "next/server";
import { getStore } from "@/lib/prototype-store";

export function GET() {
  const auditEvents = getStore().auditEvents;
  return NextResponse.json({ data: auditEvents, total: auditEvents.length });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ message: "Audit event recorded.", data: { id: `EVT-${Date.now()}`, ...body } }, { status: 201 });
}
