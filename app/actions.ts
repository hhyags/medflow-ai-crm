"use server";

import { revalidatePath } from "next/cache";
import { completeConsultation, createAppointment, createInvoice, createLabOrder, createPatient, createPrescription, queueNotification, runConnectedDemoWorkflow } from "@/lib/prototype-store";

function required(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  if (!value) {
    throw new Error(`${key} is required`);
  }
  return value;
}

export async function createPatientAction(formData: FormData) {
  createPatient({
    name: required(formData, "name"),
    phone: required(formData, "phone"),
    condition: required(formData, "condition"),
  });

  revalidatePath("/patients");
  revalidatePath("/dashboard");
  revalidatePath("/audit-logs");
}

export async function createAppointmentAction(formData: FormData) {
  createAppointment({
    patient: required(formData, "patient"),
    clinician: required(formData, "clinician"),
    time: required(formData, "time"),
    department: String(formData.get("department") ?? "General Medicine"),
  });

  revalidatePath("/appointments");
  revalidatePath("/notifications");
  revalidatePath("/dashboard");
  revalidatePath("/audit-logs");
}

export async function createPrescriptionAction(formData: FormData) {
  createPrescription({
    patientMrn: required(formData, "patientMrn"),
    medication: required(formData, "medication"),
    dosage: required(formData, "dosage"),
    note: String(formData.get("note") ?? ""),
  });

  revalidatePath("/prescriptions");
  revalidatePath("/pharmacy");
  revalidatePath("/audit-logs");
}

export async function createLabOrderAction(formData: FormData) {
  createLabOrder({
    patientMrn: required(formData, "patientMrn"),
    testName: required(formData, "testName"),
  });

  revalidatePath("/laboratory");
  revalidatePath("/emr");
  revalidatePath("/audit-logs");
}

export async function createInvoiceAction(formData: FormData) {
  createInvoice({
    patientMrn: required(formData, "patientMrn"),
    amount: Number(required(formData, "amount")),
    description: required(formData, "description"),
  });

  revalidatePath("/billing");
  revalidatePath("/audit-logs");
}

export async function queueNotificationAction(formData: FormData) {
  queueNotification({
    channel: String(formData.get("channel") ?? "SMS") as "SMS",
    recipient: required(formData, "recipient"),
    template: required(formData, "template"),
  });

  revalidatePath("/notifications");
  revalidatePath("/audit-logs");
}

export async function completeConsultationAction(formData: FormData) {
  completeConsultation({
    patientId: required(formData, "patientId"),
    appointmentId: required(formData, "appointmentId"),
    diagnosis: required(formData, "diagnosis"),
    treatmentNotes: required(formData, "treatmentNotes"),
    followUpDate: required(formData, "followUpDate"),
  });

  revalidatePath("/doctor");
  revalidatePath("/emr");
  revalidatePath("/appointments");
  revalidatePath("/audit-logs");
}

export async function runConnectedDemoWorkflowAction() {
  runConnectedDemoWorkflow();

  for (const path of ["/dashboard", "/reception", "/doctor", "/patients", "/appointments", "/prescriptions", "/laboratory", "/billing", "/notifications", "/audit-logs"]) {
    revalidatePath(path);
  }
}
