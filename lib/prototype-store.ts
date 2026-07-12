import type { Appointment, AuditEvent, Consultation, Invoice, LabOrder, NotificationMessage, Patient, Prescription } from "@/lib/types";
import { createDemoDatabase, type DemoDatabase } from "@/lib/demo-database";

type Store = DemoDatabase & {
  consultations: Consultation[];
};

const globalStore = globalThis as typeof globalThis & { __medflowStore?: Store };

function nowStamp() {
  return new Date().toISOString().slice(0, 16).replace("T", " ");
}

function createInitialStore(): Store {
  const demo = createDemoDatabase();
  return {
    ...demo,
    consultations: [],
  };
}

export function getStore() {
  if (!globalStore.__medflowStore) {
    globalStore.__medflowStore = createInitialStore();
  }
  return globalStore.__medflowStore;
}

function audit(action: string, module: string, actor = "Prototype System", severity: AuditEvent["severity"] = "Info") {
  getStore().auditEvents.unshift({
    id: `EVT-${Date.now()}`,
    actor,
    action,
    module,
    timestamp: nowStamp(),
    severity,
  });
}

export function createPatient(input: { name: string; phone: string; condition: string; gender?: string; age?: number }) {
  const store = getStore();
  const patient: Patient = {
    id: `P-${10000 + store.patients.length + 1}`,
    name: input.name,
    age: input.age ?? 35,
    gender: input.gender ?? "Not specified",
    phone: input.phone,
    condition: input.condition,
    risk: "Low",
    assignedDoctor: "Unassigned",
    lastVisit: nowStamp().slice(0, 10),
  };

  store.patients.unshift(patient);
  store.medicalHistory.unshift({
    id: `HIS-${Date.now()}`,
    patientId: patient.id,
    condition: patient.condition,
    notes: `${patient.name} registered with ${patient.condition}.`,
    recordedAt: nowStamp().slice(0, 10),
  });
  audit(`Registered patient ${patient.name}`, "Patients", "Reception");
  return patient;
}

export function createAppointment(input: { patient: string; clinician: string; time: string; department?: string }) {
  const store = getStore();
  const matchedPatient = store.patients.find((patient) => patient.name.toLowerCase() === input.patient.toLowerCase() || patient.id === input.patient);
  const appointment: Appointment = {
    id: `A-${9000 + store.appointments.length + 1}`,
    patientId: matchedPatient?.id,
    patient: matchedPatient?.name ?? input.patient,
    clinician: input.clinician,
    department: input.department ?? "General Medicine",
    time: input.time,
    status: "Waiting",
  };

  store.appointments.unshift(appointment);
  queueNotification({
    patientId: matchedPatient?.id,
    recipient: matchedPatient?.phone ?? "Unknown recipient",
    channel: "SMS",
    template: `Appointment reminder for ${appointment.time}`,
  });
  audit(`Booked appointment ${appointment.id}`, "Appointments", "Reception");
  return appointment;
}

export function completeConsultation(input: { patientId: string; appointmentId: string; diagnosis: string; treatmentNotes: string; followUpDate: string }) {
  const store = getStore();
  const consultation: Consultation = {
    id: `CON-${Date.now()}`,
    ...input,
    status: "Completed",
  };

  const appointment = store.appointments.find((item) => item.id === input.appointmentId);
  if (appointment) {
    appointment.status = "Completed";
  }

  store.consultations.unshift(consultation);
  audit(`Completed consultation for ${input.patientId}`, "EMR", "Doctor");
  return consultation;
}

export function createPrescription(input: { patientMrn: string; medication: string; dosage: string; note?: string }) {
  const store = getStore();
  const patient = store.patients.find((item) => item.id === input.patientMrn);
  const prescription: Prescription = {
    id: `RX-${1000 + store.prescriptions.length + 1}`,
    patientId: patient?.id ?? input.patientMrn,
    patientMrn: input.patientMrn,
    patient: patient?.name ?? input.patientMrn,
    medication: input.medication,
    dosage: input.dosage,
    note: input.note ?? "",
    status: "Sent to pharmacy",
  };

  store.prescriptions.unshift(prescription);
  store.medicalHistory.unshift({
    id: `HIS-${Date.now()}`,
    patientId: prescription.patientId,
    condition: "Prescription",
    notes: `${prescription.medication} - ${prescription.dosage}. ${prescription.note}`,
    recordedAt: nowStamp().slice(0, 10),
  });
  audit(`Created prescription ${prescription.id}`, "Prescriptions", "Doctor");
  return prescription;
}

export function createLabOrder(input: { patientMrn: string; testName: string; abnormal?: boolean; resultSummary?: string }) {
  const store = getStore();
  const patient = store.patients.find((item) => item.id === input.patientMrn);
  const labOrder: LabOrder = {
    id: `LAB-${2000 + store.labOrders.length + 1}`,
    patientId: patient?.id ?? input.patientMrn,
    patientMrn: input.patientMrn,
    patient: patient?.name ?? input.patientMrn,
    testName: input.testName,
    status: input.resultSummary ? "Reported" : "Ordered",
    abnormal: input.abnormal ?? false,
    resultSummary: input.resultSummary,
  };

  store.labOrders.unshift(labOrder);
  audit(`Created lab order ${labOrder.id}`, "Laboratory", "Doctor");
  return labOrder;
}

export function createInvoice(input: { patientMrn: string; amount: number; description: string; status?: Invoice["status"] }) {
  const store = getStore();
  const patient = store.patients.find((item) => item.id === input.patientMrn);
  const invoice: Invoice = {
    id: `INV-${3000 + store.invoices.length + 1}`,
    patientId: patient?.id ?? input.patientMrn,
    patientMrn: input.patientMrn,
    patient: patient?.name ?? input.patientMrn,
    amount: input.amount,
    status: input.status ?? "Pending",
    description: input.description,
  };

  store.invoices.unshift(invoice);
  audit(`Created invoice ${invoice.id}`, "Billing", "Billing");
  return invoice;
}

export function dispensePrescription(input: { prescriptionId: string }) {
  const store = getStore();
  const prescription = store.prescriptions.find((item) => item.id === input.prescriptionId);
  if (!prescription) return null;

  prescription.status = "Dispensed";
  const item = store.inventory.find((inventoryItem) => prescription.medication.includes(inventoryItem.medicine.split(" ")[0])) ?? store.inventory[0];
  if (item) {
    item.stock = Math.max(0, item.stock - 1);
  }
  const transaction = {
    id: `PHT-${Date.now()}`,
    prescriptionId: prescription.id,
    inventoryItemId: item?.id ?? "INVSTK0000",
    patientId: prescription.patientId,
    medicine: prescription.medication,
    amount: 120,
    status: "Dispensed" as const,
  };
  store.pharmacyTransactions.unshift(transaction);
  audit(`Dispensed prescription ${prescription.id}`, "Pharmacy", "Pharmacist");
  return transaction;
}

export function queueNotification(input: { patientId?: string; channel: NotificationMessage["channel"]; template: string; recipient: string }) {
  const notification: NotificationMessage = {
    id: `NTF-${4000 + getStore().notifications.length + 1}`,
    status: "Queued",
    createdAt: nowStamp(),
    ...input,
  };

  getStore().notifications.unshift(notification);
  audit(`Queued ${input.channel} notification`, "Notifications", "Notification Service");
  return notification;
}

export function runConnectedDemoWorkflow() {
  const patient = createPatient({
    name: `Demo Patient ${getStore().patients.length + 1}`,
    phone: "+91 90000 00000",
    condition: "Connected workflow demonstration",
    gender: "Not specified",
    age: 42,
  });
  const appointment = createAppointment({ patient: patient.id, clinician: "Dr. Meera Iyer", department: "General Medicine", time: "15:30" });
  const consultation = completeConsultation({
    patientId: patient.id,
    appointmentId: appointment.id,
    diagnosis: "Stable condition, follow-up advised",
    treatmentNotes: "Medication plan created. Lab screening requested.",
    followUpDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  });
  const prescription = createPrescription({ patientMrn: patient.id, medication: "Paracetamol", dosage: "500mg as needed", note: "Do not exceed recommended daily dosage." });
  const labOrder = createLabOrder({ patientMrn: patient.id, testName: "CBC", abnormal: false });
  const invoice = createInvoice({ patientMrn: patient.id, amount: 1800, description: "Consultation, prescription, and lab order" });
  const followUp = queueNotification({ patientId: patient.id, channel: "WhatsApp", template: "Follow-up appointment reminder", recipient: patient.phone });

  return { patient, appointment, consultation, prescription, labOrder, invoice, followUp };
}
