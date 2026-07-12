import { NextResponse } from "next/server";
import { answerCrmQuestion } from "@/lib/ai/ai-service";
import type { AiCrmContext, AiMessage } from "@/lib/ai/types";

export const runtime = "nodejs";

function cleanText(value: unknown, fallback = "") {
  return String(value ?? fallback).trim().slice(0, 1_000);
}

function sanitizeMessages(value: unknown): AiMessage[] {
  if (!Array.isArray(value)) return [];
  return value.slice(-6).flatMap((item) => {
    const role = item?.role === "user" ? "user" : item?.role === "assistant" ? "assistant" : null;
    const text = cleanText(item?.text);
    return role && text ? [{ role, text }] : [];
  });
}

function sanitizeContext(value: unknown): AiCrmContext {
  const raw = typeof value === "object" && value !== null ? value as Record<string, any> : {};
  const patient = typeof raw.patient === "object" && raw.patient !== null ? raw.patient as Record<string, any> : undefined;
  const appointment = typeof raw.appointment === "object" && raw.appointment !== null ? raw.appointment as Record<string, any> : undefined;
  const prescription = typeof raw.prescription === "object" && raw.prescription !== null ? raw.prescription as Record<string, any> : undefined;
  const lab = typeof raw.lab === "object" && raw.lab !== null ? raw.lab as Record<string, any> : undefined;
  const billing = typeof raw.billing === "object" && raw.billing !== null ? raw.billing as Record<string, any> : undefined;
  const latestBill = typeof billing?.latestBill === "object" && billing.latestBill !== null ? billing.latestBill as Record<string, any> : undefined;
  const dashboard = typeof raw.dashboard === "object" && raw.dashboard !== null ? raw.dashboard as Record<string, any> : undefined;

  return {
    page: raw.page === "crm" || raw.page === "dashboard" || raw.page === "billing" || raw.page === "patient" || raw.page === "laboratory" ? raw.page : "unknown",
    activeTab: cleanText(raw.activeTab).slice(0, 60),
    role: cleanText(raw.role).slice(0, 60),
    patient: patient ? {
      id: cleanText(patient.id).slice(0, 40),
      name: cleanText(patient.name).slice(0, 120),
      age: Number(patient.age) || 0,
      gender: cleanText(patient.gender).slice(0, 40),
      condition: cleanText(patient.condition).slice(0, 180),
      risk: cleanText(patient.risk).slice(0, 40),
      doctor: cleanText(patient.doctor).slice(0, 120),
      history: Array.isArray(patient.history) ? patient.history.slice(0, 6).map((item) => cleanText(item).slice(0, 180)) : [],
    } : undefined,
    appointment: appointment ? {
      id: cleanText(appointment.id).slice(0, 40),
      doctor: cleanText(appointment.doctor).slice(0, 120),
      department: cleanText(appointment.department).slice(0, 120),
      token: cleanText(appointment.token).slice(0, 40),
      time: cleanText(appointment.time).slice(0, 40),
      status: cleanText(appointment.status).slice(0, 60),
    } : undefined,
    prescription: prescription ? {
      id: cleanText(prescription.id).slice(0, 40),
      medicine: cleanText(prescription.medicine).slice(0, 160),
      dosage: cleanText(prescription.dosage).slice(0, 80),
      frequency: cleanText(prescription.frequency).slice(0, 80),
      duration: cleanText(prescription.duration).slice(0, 80),
      instructions: cleanText(prescription.instructions).slice(0, 220),
      prescribedBy: cleanText(prescription.prescribedBy).slice(0, 120),
      status: cleanText(prescription.status).slice(0, 60),
    } : undefined,
    lab: lab ? {
      id: cleanText(lab.id).slice(0, 40),
      test: cleanText(lab.test).slice(0, 140),
      status: cleanText(lab.status).slice(0, 60),
      result: cleanText(lab.result).slice(0, 220),
    } : undefined,
    billing: billing ? {
      pendingCount: Number(billing.pendingCount) || 0,
      paidCount: Number(billing.paidCount) || 0,
      latestBill: latestBill ? {
        id: cleanText(latestBill.id).slice(0, 40),
        amount: Number(latestBill.amount) || 0,
        status: cleanText(latestBill.status).slice(0, 60),
        items: cleanText(latestBill.items).slice(0, 180),
      } : undefined,
    } : undefined,
    dashboard: dashboard ? {
      patients: Number(dashboard.patients) || 0,
      appointments: Number(dashboard.appointments) || 0,
      prescriptions: Number(dashboard.prescriptions) || 0,
      pendingBills: Number(dashboard.pendingBills) || 0,
      revenue: Number(dashboard.revenue) || 0,
    } : undefined,
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const question = cleanText(body?.question);

    if (!question) {
      return NextResponse.json({ message: "Please enter a question for N." }, { status: 400 });
    }

    const result = await answerCrmQuestion({
      question,
      context: sanitizeContext(body?.context),
      messages: sanitizeMessages(body?.messages),
    });

    return NextResponse.json({
      answer: result.answer,
      usedFallback: result.usedFallback,
    });
  } catch {
    return NextResponse.json({
      answer: "N is temporarily unavailable. Please try again in a moment.",
      usedFallback: true,
    });
  }
}
