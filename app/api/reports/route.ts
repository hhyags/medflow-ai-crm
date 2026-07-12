import { NextResponse } from "next/server";

const reports = [
  { id: "RPT-5001", name: "Daily appointment report", format: ["PDF", "CSV"] },
  { id: "RPT-5002", name: "Billing summary", format: ["PDF", "CSV"] },
  { id: "RPT-5003", name: "Clinical workload", format: ["PDF"] },
];

export function GET() {
  return NextResponse.json({ data: reports, total: reports.length });
}
