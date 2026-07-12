import { NextResponse } from "next/server";
import { findDemoUser } from "@/lib/demo-auth";

const demoCredentialIds = new Set(["SA001", "HA001", "REC001", "DOC001", "DOC002", "NUR001", "LAB001", "PHA001", "BIL001", "PAT001"]);

function isValidDemoPassword(value: unknown) {
  return typeof value === "string" && value === "demo123";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const employeeId = String(body.employeeId ?? "").trim().toUpperCase();
    const quickAccess = body.quickAccess === true;

    if (!demoCredentialIds.has(employeeId)) {
      return NextResponse.json({ message: "Invalid demo credentials." }, { status: 401 });
    }

    if (!quickAccess && !isValidDemoPassword(body.password)) {
      return NextResponse.json({ message: "Invalid demo credentials." }, { status: 401 });
    }

    const user = findDemoUser(employeeId);
    if (!user) {
      return NextResponse.json({ message: "Invalid demo credentials." }, { status: 401 });
    }

    return NextResponse.json({
      user: {
        employeeId: user.employeeId,
        role: user.role,
        department: user.department,
        name: user.name,
        profilePhoto: user.profilePhoto,
        status: user.status,
        dashboardPath: user.dashboardPath,
      },
    });
  } catch {
    return NextResponse.json({ message: "Unable to sign in. Please try again." }, { status: 400 });
  }
}
