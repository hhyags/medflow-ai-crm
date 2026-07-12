import { NextResponse } from "next/server";
import { getStore, queueNotification } from "@/lib/prototype-store";

export function GET() {
  const notifications = getStore().notifications;
  return NextResponse.json({ data: notifications, total: notifications.length });
}

export async function POST(request: Request) {
  const body = await request.json();
  const notification = queueNotification({
    patientId: body.patientId,
    channel: body.channel ?? "SMS",
    template: String(body.template ?? ""),
    recipient: String(body.recipient ?? ""),
  });
  return NextResponse.json({ message: "Notification queued.", data: notification }, { status: 201 });
}
