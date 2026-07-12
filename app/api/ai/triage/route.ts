import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const symptoms = String(body.symptoms ?? "").toLowerCase();
  const risk = symptoms.includes("chest") || symptoms.includes("breath") ? "High" : "Medium";

  return NextResponse.json({
    risk,
    recommendation:
      risk === "High"
        ? "Escalate to clinician immediately and create high-priority audit event."
        : "Route to reception queue and request vitals before consultation.",
    disclaimer: "AI triage is assistive only and must be reviewed by a qualified clinician.",
  });
}
