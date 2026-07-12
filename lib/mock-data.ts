import type { Appointment, AuditEvent, Patient, Role } from "@/lib/types";

export const roles: Role[] = [
  "Admin",
  "Doctor",
  "Reception",
  "Patient",
  "Nurse",
  "Pharmacist",
  "Laboratory",
];

export const patients: Patient[] = [
  {
    id: "P-10021",
    name: "Aarav Sharma",
    age: 46,
    gender: "Male",
    phone: "+91 98765 11021",
    condition: "Type 2 diabetes follow-up",
    risk: "Medium",
    assignedDoctor: "Dr. Meera Iyer",
    lastVisit: "2026-06-28",
  },
  {
    id: "P-10022",
    name: "Nisha Rao",
    age: 31,
    gender: "Female",
    phone: "+91 98765 11022",
    condition: "Post-operative review",
    risk: "High",
    assignedDoctor: "Dr. Kabir Khan",
    lastVisit: "2026-06-30",
  },
  {
    id: "P-10023",
    name: "Dev Patel",
    age: 58,
    gender: "Male",
    phone: "+91 98765 11023",
    condition: "Cardiology consultation",
    risk: "High",
    assignedDoctor: "Dr. Tara Menon",
    lastVisit: "2026-07-01",
  },
  {
    id: "P-10024",
    name: "Sara Fernandes",
    age: 27,
    gender: "Female",
    phone: "+91 98765 11024",
    condition: "Annual wellness check",
    risk: "Low",
    assignedDoctor: "Dr. Meera Iyer",
    lastVisit: "2026-06-24",
  },
];

export const appointments: Appointment[] = [
  {
    id: "A-9011",
    patient: "Aarav Sharma",
    clinician: "Dr. Meera Iyer",
    department: "Endocrinology",
    time: "09:30",
    status: "Checked in",
  },
  {
    id: "A-9012",
    patient: "Nisha Rao",
    clinician: "Dr. Kabir Khan",
    department: "Surgery",
    time: "10:15",
    status: "Waiting",
  },
  {
    id: "A-9013",
    patient: "Dev Patel",
    clinician: "Dr. Tara Menon",
    department: "Cardiology",
    time: "11:00",
    status: "In consultation",
  },
  {
    id: "A-9014",
    patient: "Sara Fernandes",
    clinician: "Dr. Meera Iyer",
    department: "General Medicine",
    time: "13:30",
    status: "Completed",
  },
];

export const auditEvents: AuditEvent[] = [
  {
    id: "EVT-7001",
    actor: "Admin",
    action: "Updated role permissions",
    module: "Users & Roles",
    timestamp: "2026-07-02 09:20",
    severity: "Review",
  },
  {
    id: "EVT-7002",
    actor: "Dr. Tara Menon",
    action: "Opened EMR summary",
    module: "EMR",
    timestamp: "2026-07-02 10:08",
    severity: "Info",
  },
  {
    id: "EVT-7003",
    actor: "Pharmacy",
    action: "Dispensed medication",
    module: "Pharmacy",
    timestamp: "2026-07-02 10:19",
    severity: "Info",
  },
];

export const metrics = [
  { label: "Appointments today", value: "48", change: "+12%", tone: "cyan" },
  { label: "Patients waiting", value: "9", change: "-18%", tone: "green" },
  { label: "Open lab orders", value: "23", change: "+6%", tone: "amber" },
  { label: "Pending bills", value: "17", change: "-4%", tone: "slate" },
];

export const clinicalSignals = [
  { label: "High-risk patients", value: 12 },
  { label: "Prescription reviews", value: 8 },
  { label: "Abnormal lab alerts", value: 5 },
  { label: "AI follow-up suggestions", value: 21 },
];
