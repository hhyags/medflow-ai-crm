export type Role =
  | "Admin"
  | "Doctor"
  | "Reception"
  | "Patient"
  | "Nurse"
  | "Pharmacist"
  | "Laboratory";

export type StatusTone = "green" | "cyan" | "amber" | "red" | "slate";

export type Patient = {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  condition: string;
  risk: "Low" | "Medium" | "High";
  assignedDoctor: string;
  lastVisit: string;
};

export type Appointment = {
  id: string;
  patientId?: string;
  patient: string;
  clinician: string;
  department: string;
  time: string;
  status: "Checked in" | "Waiting" | "In consultation" | "Completed" | "Cancelled";
};

export type AuditEvent = {
  id: string;
  actor: string;
  action: string;
  module: string;
  timestamp: string;
  severity: "Info" | "Review" | "Critical";
};

export type Prescription = {
  id: string;
  patientId: string;
  patientMrn: string;
  patient: string;
  medication: string;
  dosage: string;
  note: string;
  status: "Draft" | "Sent to pharmacy" | "Dispensed";
};

export type LabOrder = {
  id: string;
  patientId: string;
  patientMrn: string;
  patient: string;
  testName: string;
  status: "Ordered" | "Processing" | "Reported";
  abnormal: boolean;
  resultSummary?: string;
};

export type Invoice = {
  id: string;
  patientId: string;
  patientMrn: string;
  patient: string;
  amount: number;
  status: "Pending" | "Paid" | "Refunded";
  description: string;
};

export type NotificationMessage = {
  id: string;
  patientId?: string;
  channel: "Email" | "SMS" | "WhatsApp" | "Push";
  template: string;
  recipient: string;
  status: "Queued" | "Delivered" | "Failed";
  createdAt: string;
};

export type Consultation = {
  id: string;
  patientId: string;
  appointmentId: string;
  diagnosis: string;
  treatmentNotes: string;
  followUpDate: string;
  status: "Open" | "Completed";
};
