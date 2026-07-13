"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  BadgeIndianRupee,
  Bell,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  Pill,
  ReceiptText,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { type DemoRole, type DemoSession } from "@/lib/demo-auth";
import type { LucideIcon } from "lucide-react";

type CrmPatient = {
  id: string;
  name: string;
  phone: string;
  age: number;
  gender: string;
  condition: string;
  risk: "Low" | "Medium" | "High";
  doctor: string;
  history: string[];
};

type CrmAppointment = {
  id: string;
  patientId: string;
  patient: string;
  doctor: string;
  department: string;
  token: string;
  time: string;
  status: "Booked" | "Checked in" | "In consultation" | "Completed";
};

type CrmPrescription = {
  id: string;
  patientId: string;
  medicine: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  prescribedBy: string;
  status: "Generated" | "Dispensed";
};

type CrmLab = {
  id: string;
  patientId: string;
  test: string;
  status: "Requested" | "Uploaded";
  result: string;
};

type CrmBill = {
  id: string;
  patientId: string;
  amount: number;
  status: "Pending" | "Paid";
  items: string;
};

type CrmNotification = {
  id: string;
  patientId: string;
  channel: "SMS" | "WhatsApp" | "Email";
  message: string;
  status: "Queued" | "Delivered";
};

type Audit = {
  id: string;
  action: string;
  module: string;
  actor: string;
};

type AiMessage = {
  id: string;
  sender: "assistant" | "user";
  text: string;
};

type WorkflowActionKey =
  | "runFullWorkflow"
  | "registerPatient"
  | "bookAppointment"
  | "checkInPatient"
  | "startConsultation"
  | "completeConsultation"
  | "generatePrescription"
  | "requestLab"
  | "uploadLabReport"
  | "dispenseMedicine"
  | "createBill"
  | "receivePayment";

type PortalCardKey = "appointments" | "prescriptions" | "laboratory" | "billing" | "notifications" | "audit";

const doctors = [
  { name: "Dr. Meera Iyer", department: "General Medicine" },
  { name: "Dr. Arjun Rao", department: "Cardiology" },
  { name: "Dr. Tara Menon", department: "Orthopedics" },
  { name: "Dr. Kabir Khan", department: "Pediatrics" },
];

const initialPatients: CrmPatient[] = [
  {
    id: "PAT001",
    name: "Aarav Sharma",
    phone: "+91 98000 10001",
    age: 46,
    gender: "Male",
    condition: "Type 2 diabetes follow-up",
    risk: "Medium",
    doctor: "Dr. Meera Iyer",
    history: ["Registered", "Diabetes follow-up", "HbA1c reviewed"],
  },
  {
    id: "PAT002",
    name: "Nisha Rao",
    phone: "+91 98000 10002",
    age: 31,
    gender: "Female",
    condition: "Post-operative review",
    risk: "High",
    doctor: "Dr. Tara Menon",
    history: ["Registered", "Surgery review", "Pain medication prescribed"],
  },
  {
    id: "PAT003",
    name: "Dev Patel",
    phone: "+91 98000 10003",
    age: 58,
    gender: "Male",
    condition: "Cardiology consultation",
    risk: "High",
    doctor: "Dr. Arjun Rao",
    history: ["Registered", "ECG uploaded", "Cardiology review pending"],
  },
];

const roleTabs: Record<DemoRole, string[]> = {
  "Super Admin": ["Overview", "Reception", "Doctor", "Lab", "Pharmacy", "Billing", "Analytics", "Audit"],
  "Hospital Admin": ["Overview", "Reception", "Doctor", "Lab", "Pharmacy", "Billing", "Analytics", "Audit"],
  Receptionist: ["Reception", "Overview", "Billing", "Notifications"],
  Doctor: ["Doctor", "Reception", "Lab", "Pharmacy", "Patient History"],
  Nurse: ["Nurse", "Doctor", "Patient History"],
  "Laboratory Technician": ["Lab", "Overview", "Notifications"],
  Pharmacist: ["Pharmacy", "Billing", "Overview"],
  "Billing Executive": ["Billing", "Overview", "Analytics"],
  Patient: ["Patient Portal", "Patient History", "Billing", "Notifications"],
};

const roleActionAccess: Record<DemoRole, WorkflowActionKey[]> = {
  "Super Admin": ["runFullWorkflow", "registerPatient", "bookAppointment", "checkInPatient", "startConsultation", "completeConsultation", "generatePrescription", "requestLab", "uploadLabReport", "dispenseMedicine", "createBill", "receivePayment"],
  "Hospital Admin": ["runFullWorkflow", "registerPatient", "bookAppointment", "checkInPatient", "startConsultation", "completeConsultation", "generatePrescription", "requestLab", "uploadLabReport", "dispenseMedicine", "createBill", "receivePayment"],
  Receptionist: ["registerPatient", "bookAppointment", "checkInPatient", "createBill"],
  Doctor: ["startConsultation", "completeConsultation", "generatePrescription", "requestLab"],
  Nurse: ["checkInPatient", "startConsultation", "requestLab"],
  "Laboratory Technician": ["uploadLabReport"],
  Pharmacist: ["dispenseMedicine"],
  "Billing Executive": ["createBill", "receivePayment"],
  Patient: ["bookAppointment"],
};

const roleCardAccess: Record<DemoRole, PortalCardKey[]> = {
  "Super Admin": ["appointments", "prescriptions", "laboratory", "billing", "notifications", "audit"],
  "Hospital Admin": ["appointments", "prescriptions", "laboratory", "billing", "notifications", "audit"],
  Receptionist: ["appointments", "billing", "notifications"],
  Doctor: ["appointments", "prescriptions", "laboratory", "notifications"],
  Nurse: ["appointments", "laboratory", "notifications"],
  "Laboratory Technician": ["laboratory", "notifications"],
  Pharmacist: ["prescriptions", "billing", "notifications"],
  "Billing Executive": ["billing", "notifications"],
  Patient: ["appointments", "prescriptions", "laboratory", "billing", "notifications"],
};

function portalDescription(role: DemoRole) {
  const descriptions: Record<DemoRole, string> = {
    "Super Admin": "Full enterprise command center with every workflow enabled.",
    "Hospital Admin": "Hospital operations view with cross-department controls.",
    Receptionist: "Front desk portal for registration, appointments, queue, and billing handoff.",
    Doctor: "Clinical portal for assigned patients, consultation, prescriptions, and lab requests.",
    Nurse: "Nursing portal for queue support, vitals handoff, and care coordination.",
    "Laboratory Technician": "Lab portal for requested tests, report upload, and patient notification.",
    Pharmacist: "Pharmacy portal for prescriptions, medicine dispensing, and billing handoff.",
    "Billing Executive": "Billing portal for invoices, payments, receipts, and revenue follow-up.",
    Patient: "Patient self-service portal for own appointments, prescriptions, reports, bills, and notifications.",
  };
  return descriptions[role];
}

function nextId(prefix: string, count: number) {
  return `${prefix}${String(count + 1).padStart(3, "0")}`;
}

function toneClass(tone: string) {
  if (tone === "High" || tone === "Pending") return "bg-red-50 text-red-700 ring-red-200";
  if (tone === "Medium" || tone === "Queued") return "bg-amber-50 text-amber-800 ring-amber-200";
  return "bg-emerald-50 text-emerald-700 ring-emerald-200";
}

function Badge({ children, tone = "Low" }: { children: React.ReactNode; tone?: string }) {
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-black ring-1 ${toneClass(tone)}`}>{children}</span>;
}

export function WorkingCrmConsole({ initialRole }: { initialRole: DemoRole }) {
  const [session, setSession] = useState<DemoSession | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [role, setRole] = useState<DemoRole>(initialRole);
  const [activeTab, setActiveTab] = useState(roleTabs[initialRole][0]);
  const [patients, setPatients] = useState(initialPatients);
  const [appointments, setAppointments] = useState<CrmAppointment[]>([
    { id: "APT001", patientId: "PAT001", patient: "Aarav Sharma", doctor: "Dr. Meera Iyer", department: "General Medicine", token: "T-101", time: "09:30", status: "Checked in" },
    { id: "APT002", patientId: "PAT002", patient: "Nisha Rao", doctor: "Dr. Tara Menon", department: "Orthopedics", token: "T-102", time: "10:00", status: "Booked" },
    { id: "APT003", patientId: "PAT003", patient: "Dev Patel", doctor: "Dr. Arjun Rao", department: "Cardiology", token: "T-103", time: "10:30", status: "In consultation" },
  ]);
  const [prescriptions, setPrescriptions] = useState<CrmPrescription[]>([
    {
      id: "RX001",
      patientId: "PAT001",
      medicine: "Metformin 500mg",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "30 days",
      instructions: "Take after meals. Review blood sugar log during follow-up.",
      prescribedBy: "Dr. Meera Iyer",
      status: "Generated",
    },
  ]);
  const [labs, setLabs] = useState<CrmLab[]>([
    { id: "LAB001", patientId: "PAT003", test: "ECG", status: "Uploaded", result: "Abnormal rhythm flag - doctor review required" },
  ]);
  const [bills, setBills] = useState<CrmBill[]>([
    { id: "BIL001", patientId: "PAT001", amount: 2400, status: "Paid", items: "Consultation + Medicine" },
    { id: "BIL002", patientId: "PAT003", amount: 5800, status: "Pending", items: "Cardiology consultation + ECG" },
  ]);
  const [notifications, setNotifications] = useState<CrmNotification[]>([
    { id: "NTF001", patientId: "PAT001", channel: "SMS", message: "Appointment reminder delivered", status: "Delivered" },
  ]);
  const [audit, setAudit] = useState<Audit[]>([
    { id: "EVT001", action: "Demo console opened", module: "System", actor: initialRole },
  ]);
  const [selectedPatientId, setSelectedPatientId] = useState("PAT001");
  const [toast, setToast] = useState("CRM ready. Select a workflow action to update the demo database.");
  const [aiOpen, setAiOpen] = useState(false);
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiBusy, setAiBusy] = useState(false);
  const [aiMessages, setAiMessages] = useState<AiMessage[]>([
    {
      id: "AI001",
      sender: "assistant",
      text: "Hi, I am N — the MedFlow CRM assistant. Ask me about the selected patient, appointments, prescription, lab, billing, or next workflow step.",
    },
  ]);

  const selectedPatient = patients.find((patient) => patient.id === selectedPatientId) ?? patients[0];

  useEffect(() => {
    try {
      const rawSession = window.sessionStorage.getItem("medflow-demo-session");
      if (!rawSession) {
        setSessionChecked(true);
        return;
      }
      const parsed = JSON.parse(rawSession) as DemoSession;
      if (parsed?.role && roleTabs[parsed.role]) {
        setSession(parsed);
        setRole(parsed.role);
        setActiveTab(roleTabs[parsed.role][0]);
      }
    } catch {
      window.sessionStorage.removeItem("medflow-demo-session");
    } finally {
      setSessionChecked(true);
    }
  }, []);

  const summary = useMemo(() => {
    const revenue = bills.filter((bill) => bill.status === "Paid").reduce((sum, bill) => sum + bill.amount, 0);
    return {
      patients: patients.length,
      appointments: appointments.length,
      waiting: appointments.filter((appointment) => appointment.status === "Booked" || appointment.status === "Checked in").length,
      prescriptions: prescriptions.length,
      labs: labs.length,
      pendingBills: bills.filter((bill) => bill.status === "Pending").length,
      revenue,
    };
  }, [appointments, bills, labs.length, patients.length, prescriptions.length]);

  const visiblePatients = useMemo(() => {
    if (role === "Patient" && session?.employeeId) {
      return patients.filter((patient) => patient.id === session.employeeId);
    }
    if (role === "Doctor" && session?.name) {
      return patients.filter((patient) => patient.doctor === session.name);
    }
    if (role === "Nurse") {
      const activePatientIds = new Set(appointments.filter((appointment) => appointment.status !== "Completed").map((appointment) => appointment.patientId));
      return patients.filter((patient) => activePatientIds.has(patient.id) || patient.risk === "High");
    }
    if (role === "Laboratory Technician") {
      const labPatientIds = new Set(labs.map((lab) => lab.patientId));
      return patients.filter((patient) => labPatientIds.has(patient.id));
    }
    if (role === "Pharmacist") {
      const prescriptionPatientIds = new Set(prescriptions.map((prescription) => prescription.patientId));
      return patients.filter((patient) => prescriptionPatientIds.has(patient.id));
    }
    if (role === "Billing Executive") {
      const billingPatientIds = new Set(bills.map((bill) => bill.patientId));
      return patients.filter((patient) => billingPatientIds.has(patient.id));
    }
    return patients;
  }, [appointments, bills, labs, patients, prescriptions, role, session?.employeeId, session?.name]);

  useEffect(() => {
    if (visiblePatients.length > 0 && !visiblePatients.some((patient) => patient.id === selectedPatientId)) {
      setSelectedPatientId(visiblePatients[0].id);
    }
  }, [selectedPatientId, visiblePatients]);

  function addAudit(action: string, module: string) {
    setAudit((items) => [{ id: nextId("EVT", items.length), action, module, actor: role }, ...items]);
  }

  function registerPatient() {
    const id = nextId("PAT", patients.length);
    const doctor = doctors[patients.length % doctors.length];
    const patient: CrmPatient = {
      id,
      name: `Demo Patient ${patients.length + 1}`,
      phone: `+91 98${String(10000000 + patients.length).slice(0, 8)}`,
      age: 28 + (patients.length % 45),
      gender: patients.length % 2 === 0 ? "Female" : "Male",
      condition: "New registration - fever and fatigue",
      risk: "Low",
      doctor: doctor.name,
      history: ["Registered through reception"],
    };
    setPatients((items) => [patient, ...items]);
    setSelectedPatientId(id);
    setToast(`${patient.name} registered and added to patient database.`);
    addAudit(`Registered ${patient.name}`, "Reception");
  }

  function bookAppointment() {
    const doctor = doctors[appointments.length % doctors.length];
    const appointment: CrmAppointment = {
      id: nextId("APT", appointments.length),
      patientId: selectedPatient.id,
      patient: selectedPatient.name,
      doctor: doctor.name,
      department: doctor.department,
      token: `T-${101 + appointments.length}`,
      time: `${String(9 + (appointments.length % 8)).padStart(2, "0")}:30`,
      status: "Booked",
    };
    setAppointments((items) => [appointment, ...items]);
    setNotifications((items) => [
      { id: nextId("NTF", items.length), patientId: selectedPatient.id, channel: "SMS", message: `Appointment ${appointment.id} booked for ${appointment.time}`, status: "Queued" },
      ...items,
    ]);
    setToast(`Appointment booked. Token ${appointment.token} generated and notification queued.`);
    addAudit(`Booked appointment ${appointment.id}`, "Appointments");
  }

  function checkInPatient() {
    setAppointments((items) =>
      items.map((appointment) =>
        appointment.patientId === selectedPatient.id && appointment.status === "Booked"
          ? { ...appointment, status: "Checked in" }
          : appointment
      )
    );
    setToast(`${selectedPatient.name} checked in at reception. Queue updated.`);
    addAudit(`Checked in ${selectedPatient.name}`, "Reception");
  }

  function startConsultation() {
    setAppointments((items) =>
      items.map((appointment) =>
        appointment.patientId === selectedPatient.id && appointment.status !== "Completed"
          ? { ...appointment, status: "In consultation" }
          : appointment
      )
    );
    setToast(`Doctor consultation started for ${selectedPatient.name}.`);
    addAudit(`Started consultation for ${selectedPatient.name}`, "Doctor");
  }

  function completeConsultation() {
    setAppointments((items) =>
      items.map((appointment) =>
        appointment.patientId === selectedPatient.id && appointment.status === "In consultation"
          ? { ...appointment, status: "Completed" }
          : appointment
      )
    );
    setPatients((items) =>
      items.map((patient) =>
        patient.id === selectedPatient.id
          ? { ...patient, history: [`Consultation completed: ${patient.condition}`, ...patient.history] }
          : patient
      )
    );
    setToast(`Consultation completed and medical history updated.`);
    addAudit(`Completed consultation for ${selectedPatient.name}`, "EMR");
  }

  function generatePrescription() {
    const prescription: CrmPrescription = {
      id: nextId("RX", prescriptions.length),
      patientId: selectedPatient.id,
      medicine: selectedPatient.risk === "High" ? "Atorvastatin 10mg" : "Paracetamol 500mg",
      dosage: selectedPatient.risk === "High" ? "10mg" : "500mg",
      frequency: selectedPatient.risk === "High" ? "Once nightly" : "Twice daily",
      duration: selectedPatient.risk === "High" ? "30 days" : "3 days",
      instructions: selectedPatient.risk === "High" ? "Take after dinner. Avoid missed doses." : "Take after food. Stop when fever resolves.",
      prescribedBy: selectedPatient.doctor,
      status: "Generated",
    };
    setPrescriptions((items) => [prescription, ...items]);
    setPatients((items) => items.map((patient) => patient.id === selectedPatient.id ? { ...patient, history: [`Prescription ${prescription.id}: ${prescription.medicine}`, ...patient.history] } : patient));
    setToast(`Prescription ${prescription.id} generated and sent to pharmacy.`);
    addAudit(`Generated prescription ${prescription.id}`, "Prescriptions");
  }

  function requestLab() {
    const lab: CrmLab = {
      id: nextId("LAB", labs.length),
      patientId: selectedPatient.id,
      test: selectedPatient.risk === "High" ? "ECG + Lipid Profile" : "CBC",
      status: "Requested",
      result: "Awaiting sample collection",
    };
    setLabs((items) => [lab, ...items]);
    setToast(`Lab request ${lab.id} created for ${selectedPatient.name}.`);
    addAudit(`Created lab request ${lab.id}`, "Laboratory");
  }

  function uploadLabReport() {
    setLabs((items) =>
      items.map((lab) =>
        lab.patientId === selectedPatient.id && lab.status === "Requested"
          ? { ...lab, status: "Uploaded", result: "Report uploaded: values within clinical review range" }
          : lab
      )
    );
    setNotifications((items) => [{ id: nextId("NTF", items.length), patientId: selectedPatient.id, channel: "WhatsApp", message: "Lab report is ready", status: "Queued" }, ...items]);
    setToast(`Lab report uploaded and patient notification queued.`);
    addAudit(`Uploaded lab report for ${selectedPatient.name}`, "Laboratory");
  }

  function dispenseMedicine() {
    setPrescriptions((items) =>
      items.map((rx) =>
        rx.patientId === selectedPatient.id && rx.status === "Generated" ? { ...rx, status: "Dispensed" } : rx
      )
    );
    setToast(`Medicine dispensed for ${selectedPatient.name}. Pharmacy stock and billing can be updated.`);
    addAudit(`Dispensed medicine for ${selectedPatient.name}`, "Pharmacy");
  }

  function createBill() {
    const amount = 1200 + prescriptions.filter((rx) => rx.patientId === selectedPatient.id).length * 450 + labs.filter((lab) => lab.patientId === selectedPatient.id).length * 700;
    const bill: CrmBill = {
      id: nextId("BIL", bills.length),
      patientId: selectedPatient.id,
      amount,
      status: "Pending",
      items: "Consultation + prescription + laboratory services",
    };
    setBills((items) => [bill, ...items]);
    setToast(`Invoice ${bill.id} created for ₹${amount}.`);
    addAudit(`Created invoice ${bill.id}`, "Billing");
  }

  function receivePayment() {
    setBills((items) =>
      items.map((bill) => (bill.patientId === selectedPatient.id && bill.status === "Pending" ? { ...bill, status: "Paid" } : bill))
    );
    setNotifications((items) => [{ id: nextId("NTF", items.length), patientId: selectedPatient.id, channel: "SMS", message: "Payment receipt generated", status: "Delivered" }, ...items]);
    setToast(`Payment received. Receipt generated and patient history updated.`);
    addAudit(`Received payment for ${selectedPatient.name}`, "Billing");
  }

  function runFullWorkflow() {
    const patientId = nextId("PAT", patients.length);
    const doctor = doctors[patients.length % doctors.length];
    const patient: CrmPatient = {
      id: patientId,
      name: `Workflow Patient ${patients.length + 1}`,
      phone: `+91 98${String(20000000 + patients.length).slice(0, 8)}`,
      age: 34,
      gender: "Female",
      condition: "Complete CRM workflow demonstration",
      risk: "Medium",
      doctor: doctor.name,
      history: [
        "Registered through reception",
        "Token generated",
        "Checked in",
        "Doctor consultation completed",
        "Prescription generated",
        "Lab request created",
        "Invoice generated",
        "Receipt pending",
      ],
    };
    const appointment: CrmAppointment = {
      id: nextId("APT", appointments.length),
      patientId,
      patient: patient.name,
      doctor: doctor.name,
      department: doctor.department,
      token: `T-${101 + appointments.length}`,
      time: "15:30",
      status: "Completed",
    };
    const prescription: CrmPrescription = {
      id: nextId("RX", prescriptions.length),
      patientId,
      medicine: "Paracetamol 500mg",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "3 days",
      instructions: "Take after food. Do not exceed recommended daily dose.",
      prescribedBy: doctor.name,
      status: "Generated",
    };
    const lab: CrmLab = {
      id: nextId("LAB", labs.length),
      patientId,
      test: "CBC",
      status: "Uploaded",
      result: "Report uploaded: values within expected range",
    };
    const bill: CrmBill = {
      id: nextId("BIL", bills.length),
      patientId,
      amount: 2350,
      status: "Pending",
      items: "Consultation + prescription + CBC lab report",
    };
    const notification: CrmNotification = {
      id: nextId("NTF", notifications.length),
      patientId,
      channel: "WhatsApp",
      message: "Follow-up and receipt reminder queued",
      status: "Queued",
    };

    setPatients((items) => [patient, ...items]);
    setAppointments((items) => [appointment, ...items]);
    setPrescriptions((items) => [prescription, ...items]);
    setLabs((items) => [lab, ...items]);
    setBills((items) => [bill, ...items]);
    setNotifications((items) => [notification, ...items]);
    setSelectedPatientId(patientId);
    setAudit((items) => [
      { id: nextId("EVT", items.length), action: `Full workflow completed for ${patient.name}`, module: "End-to-end CRM", actor: role },
      ...items,
    ]);
    setToast("Full workflow executed: registration, appointment, token, check-in, consultation, prescription, lab report, billing, notification, audit.");
  }

  const tabs = roleTabs[role];

  function logout() {
    window.sessionStorage.removeItem("medflow-demo-session");
    window.location.href = "/login";
  }

  function buildAiContext() {
    const patientAppointments = appointments.filter((item) => item.patientId === selectedPatient.id);
    const patientPrescriptions = prescriptions.filter((item) => item.patientId === selectedPatient.id);
    const patientLabs = labs.filter((item) => item.patientId === selectedPatient.id);
    const patientBills = bills.filter((item) => item.patientId === selectedPatient.id);

    return {
      page: "crm",
      activeTab,
      role,
      patient: {
        id: selectedPatient.id,
        name: selectedPatient.name,
        age: selectedPatient.age,
        gender: selectedPatient.gender,
        condition: selectedPatient.condition,
        risk: selectedPatient.risk,
        doctor: selectedPatient.doctor,
        history: selectedPatient.history.slice(0, 6),
      },
      appointment: patientAppointments[0] ? {
        id: patientAppointments[0].id,
        doctor: patientAppointments[0].doctor,
        department: patientAppointments[0].department,
        token: patientAppointments[0].token,
        time: patientAppointments[0].time,
        status: patientAppointments[0].status,
      } : undefined,
      prescription: patientPrescriptions[0] ? {
        id: patientPrescriptions[0].id,
        medicine: patientPrescriptions[0].medicine,
        dosage: patientPrescriptions[0].dosage,
        frequency: patientPrescriptions[0].frequency,
        duration: patientPrescriptions[0].duration,
        instructions: patientPrescriptions[0].instructions,
        prescribedBy: patientPrescriptions[0].prescribedBy,
        status: patientPrescriptions[0].status,
      } : undefined,
      lab: patientLabs[0] ? {
        id: patientLabs[0].id,
        test: patientLabs[0].test,
        status: patientLabs[0].status,
        result: patientLabs[0].result,
      } : undefined,
      billing: {
        pendingCount: patientBills.filter((bill) => bill.status === "Pending").length,
        paidCount: patientBills.filter((bill) => bill.status === "Paid").length,
        latestBill: patientBills[0] ? {
          id: patientBills[0].id,
          amount: patientBills[0].amount,
          status: patientBills[0].status,
          items: patientBills[0].items,
        } : undefined,
      },
      dashboard: summary,
    };
  }

  async function askAiAssistant(questionOverride?: string) {
    const question = (questionOverride ?? aiQuestion).trim();
    if (!question || aiBusy) return;
    const userMessage: AiMessage = { id: nextId("AIU", aiMessages.length), sender: "user", text: question };
    setAiMessages((items) => [...items, userMessage]);
    setAiQuestion("");
    setAiOpen(true);
    addAudit("Asked CRM AI assistant", "AI Assistant");
    setAiBusy(true);

    try {
      const response = await fetch("/api/ai/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          context: buildAiContext(),
          messages: aiMessages.slice(-6).map((message) => ({
            role: message.sender,
            text: message.text,
          })),
        }),
      });
      const payload = await response.json();
      const answer = response.ok && typeof payload?.answer === "string"
        ? payload.answer
        : "N is temporarily unavailable. Please try again in a moment.";
      setAiMessages((items) => [...items, { id: nextId("AIA", items.length), sender: "assistant", text: answer }]);
    } catch {
      setAiMessages((items) => [...items, { id: nextId("AIA", items.length), sender: "assistant", text: "N is temporarily unavailable. Please try again in a moment." }]);
    } finally {
      setAiBusy(false);
    }
  }

  if (!sessionChecked) {
    return (
      <main className="grid min-h-screen place-items-center bg-med-50 px-4">
        <section className="rounded-3xl border border-cyan-100 bg-white p-8 text-center shadow-soft">
          <p className="font-black text-med-800">Checking secure demo session...</p>
        </section>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="grid min-h-screen place-items-center bg-med-50 px-4">
        <section className="max-w-md rounded-3xl border border-cyan-100 bg-white p-8 text-center shadow-soft">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-med-700">Session required</p>
          <h1 className="mt-3 text-3xl font-black">Please sign in from the demo login page.</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">The CRM console only opens for the role attached to the sanitized demo session.</p>
          <Link href="/login" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-2xl bg-med-600 px-5 py-2.5 text-sm font-black text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">
            Go to login
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-med-50 via-white to-cyan-50 pb-28 text-slate-950">
      <header className="sticky top-0 z-20 border-b border-cyan-100 bg-white/90 px-4 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-med-700">Fully working college demo CRM</p>
            <h1 className="text-3xl font-black">MedFlow AI CRM Console</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-2xl bg-cyan-50 px-4 py-2 text-sm font-black text-med-900">{session.employeeId} - {session.role}</span>
            <button onClick={logout} className="cursor-pointer rounded-2xl border border-cyan-200 bg-white px-4 py-2 text-sm font-bold text-med-800 hover:bg-cyan-50 focus:outline-none focus:ring-4 focus:ring-cyan-200">Logout</button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-6">
        <div className="rounded-3xl border border-cyan-100 bg-white p-5 shadow-soft">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-black">{session.name}</p>
              <p className="text-sm text-slate-600">{role} - {session.department} - {portalDescription(role)}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-10 cursor-pointer rounded-2xl px-4 py-2 text-sm font-black transition focus:outline-none focus:ring-4 focus:ring-cyan-200 ${activeTab === tab ? "bg-med-600 text-white" : "bg-cyan-50 text-med-900 hover:bg-cyan-100"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
          {toast}
        </div>

        <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {([
            { label: "Patients", value: summary.patients, icon: Users },
            { label: "Appointments", value: summary.appointments, icon: CalendarDays },
            { label: "Prescriptions", value: summary.prescriptions, icon: Pill },
            { label: "Revenue", value: `Rs. ${summary.revenue}`, icon: BadgeIndianRupee },
          ] satisfies Array<{ label: string; value: string | number; icon: LucideIcon }>).map(({ label, value, icon: IconComponent }) => {
            return (
              <article key={label} className="rounded-3xl border border-cyan-100 bg-white p-5 shadow-soft">
                <IconComponent className="size-6 text-med-700" />
                <p className="mt-4 text-sm font-bold text-slate-600">{label}</p>
                <p className="mt-1 text-3xl font-black">{value}</p>
              </article>
            );
          })}
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
          <aside className="rounded-3xl border border-cyan-100 bg-white p-5 shadow-soft">
            <div className="flex items-center gap-2">
              <Search className="size-5 text-med-700" />
              <h2 className="text-xl font-black">Patient selector</h2>
            </div>
            <div className="mt-4 space-y-3">
              {visiblePatients.slice(0, 8).map((patient) => (
                <button
                  key={patient.id}
                  onClick={() => setSelectedPatientId(patient.id)}
                  className={`w-full cursor-pointer rounded-2xl p-4 text-left transition focus:outline-none focus:ring-4 focus:ring-cyan-200 ${selectedPatientId === patient.id ? "bg-med-600 text-white" : "bg-cyan-50 hover:bg-cyan-100"}`}
                >
                  <span className="block font-black">{patient.name}</span>
                  <span className={`block text-sm ${selectedPatientId === patient.id ? "text-cyan-50" : "text-slate-600"}`}>{patient.id} · {patient.condition}</span>
                </button>
              ))}
              {visiblePatients.length === 0 ? (
                <div className="rounded-2xl bg-cyan-50 p-4 text-sm font-bold text-slate-600">
                  No patients are assigned to this role in the current demo data.
                </div>
              ) : null}
            </div>
          </aside>

          <div className="space-y-6">
            <WorkflowPanel
              activeTab={activeTab}
              selectedPatient={selectedPatient}
              appointments={appointments}
              prescriptions={prescriptions}
              labs={labs}
              bills={bills}
              notifications={notifications}
              audit={audit}
              allowedActions={roleActionAccess[role]}
              visibleCards={roleCardAccess[role]}
              registerPatient={registerPatient}
              bookAppointment={bookAppointment}
              checkInPatient={checkInPatient}
              startConsultation={startConsultation}
              completeConsultation={completeConsultation}
              generatePrescription={generatePrescription}
              requestLab={requestLab}
              uploadLabReport={uploadLabReport}
              dispenseMedicine={dispenseMedicine}
              createBill={createBill}
              receivePayment={receivePayment}
              runFullWorkflow={runFullWorkflow}
            />
          </div>
        </section>
      </section>

      <CrmAiAssistant
        isOpen={aiOpen}
        isBusy={aiBusy}
        messages={aiMessages}
        question={aiQuestion}
        selectedPatient={selectedPatient}
        onOpen={() => setAiOpen(true)}
        onClose={() => setAiOpen(false)}
        onQuestionChange={setAiQuestion}
        onAsk={askAiAssistant}
      />
    </main>
  );
}

function CrmAiAssistant({
  isOpen,
  isBusy,
  messages,
  question,
  selectedPatient,
  onOpen,
  onClose,
  onQuestionChange,
  onAsk,
}: {
  isOpen: boolean;
  isBusy: boolean;
  messages: AiMessage[];
  question: string;
  selectedPatient: CrmPatient;
  onOpen: () => void;
  onClose: () => void;
  onQuestionChange: (value: string) => void;
  onAsk: (questionOverride?: string) => void;
}) {
  const quickPrompts = [
    "Show prescription details",
    "What is the next workflow step?",
    "Summarize billing",
  ];

  return (
    <aside className="fixed bottom-5 right-5 z-40 flex max-w-[calc(100vw-2.5rem)] flex-col items-end gap-3">
      {isOpen ? (
        <section className="w-[min(24rem,calc(100vw-2.5rem))] overflow-hidden rounded-3xl border border-cyan-100 bg-white shadow-2xl" aria-label="MedFlow AI assistant">
          <div className="flex items-start justify-between gap-3 bg-med-600 p-4 text-white">
            <div>
              <div className="flex items-center gap-2">
                <span className="grid size-10 place-items-center rounded-2xl bg-white text-lg font-black text-med-700">N</span>
                <div>
                  <p className="font-black">N AI Assistant</p>
                  <p className="text-xs font-bold text-cyan-50">CRM help for {selectedPatient.name}</p>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grid size-9 cursor-pointer place-items-center rounded-2xl bg-white/15 hover:bg-white/25 focus:outline-none focus:ring-4 focus:ring-cyan-200"
              aria-label="Close AI assistant"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="max-h-80 space-y-3 overflow-y-auto bg-cyan-50 p-4">
            {messages.slice(-8).map((message) => (
              <div key={message.id} className={`rounded-2xl p-3 text-sm leading-6 ${message.sender === "user" ? "ml-8 bg-med-600 text-white" : "mr-8 bg-white text-slate-700"}`}>
                {message.text}
              </div>
            ))}
            {isBusy ? (
              <div className="mr-8 rounded-2xl bg-white p-3 text-sm font-bold text-slate-600">
                N is checking the CRM context...
              </div>
            ) : null}
          </div>

          <div className="border-t border-cyan-100 bg-white p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => onAsk(prompt)}
                  className="rounded-full bg-cyan-50 px-3 py-1.5 text-xs font-black text-med-900 hover:bg-cyan-100 focus:outline-none focus:ring-4 focus:ring-cyan-200"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                onAsk();
              }}
              className="flex gap-2"
            >
              <label className="sr-only" htmlFor="crm-ai-question">Ask N AI assistant</label>
              <input
                id="crm-ai-question"
                value={question}
                onChange={(event) => onQuestionChange(event.target.value)}
                placeholder="Ask about this patient..."
                disabled={isBusy}
                className="min-h-11 flex-1 rounded-2xl border border-cyan-100 px-4 text-sm outline-none focus:ring-4 focus:ring-cyan-200"
              />
              <button
                type="submit"
                disabled={isBusy}
                className="grid size-11 cursor-pointer place-items-center rounded-2xl bg-med-600 text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200"
                aria-label="Ask AI assistant"
              >
                <Send className="size-4" />
              </button>
            </form>
            <p className="mt-3 text-xs leading-5 text-slate-500">Demo guidance only. Clinical decisions must be approved by a doctor.</p>
          </div>
        </section>
      ) : null}

      <button
        type="button"
        onClick={onOpen}
        className="group flex size-16 cursor-pointer items-center justify-center rounded-full bg-med-600 text-2xl font-black text-white shadow-2xl ring-4 ring-cyan-100 transition hover:scale-105 hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-300"
        aria-label="Open N AI assistant"
      >
        <span className="absolute -mt-12 hidden rounded-full bg-slate-950 px-3 py-1 text-xs font-bold text-white group-hover:block">Ask N</span>
        {isOpen ? <Sparkles className="size-7" /> : "N"}
      </button>
    </aside>
  );
}

function ActionButton({ icon: Icon, label, onClick }: { icon: LucideIcon; label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-med-600 px-4 py-2 text-sm font-black text-white hover:bg-med-700 focus:outline-none focus:ring-4 focus:ring-cyan-200">
      <Icon className="size-4" />
      {label}
    </button>
  );
}

function WorkflowPanel(props: {
  activeTab: string;
  selectedPatient: CrmPatient;
  appointments: CrmAppointment[];
  prescriptions: CrmPrescription[];
  labs: CrmLab[];
  bills: CrmBill[];
  notifications: CrmNotification[];
  audit: Audit[];
  allowedActions: WorkflowActionKey[];
  visibleCards: PortalCardKey[];
  registerPatient: () => void;
  bookAppointment: () => void;
  checkInPatient: () => void;
  startConsultation: () => void;
  completeConsultation: () => void;
  generatePrescription: () => void;
  requestLab: () => void;
  uploadLabReport: () => void;
  dispenseMedicine: () => void;
  createBill: () => void;
  receivePayment: () => void;
  runFullWorkflow: () => void;
}) {
  const patientAppointments = props.appointments.filter((item) => item.patientId === props.selectedPatient.id);
  const patientPrescriptions = props.prescriptions.filter((item) => item.patientId === props.selectedPatient.id);
  const patientLabs = props.labs.filter((item) => item.patientId === props.selectedPatient.id);
  const patientBills = props.bills.filter((item) => item.patientId === props.selectedPatient.id);
  const actions = ([
    { key: "runFullWorkflow", icon: Activity, label: "Run full workflow", onClick: props.runFullWorkflow },
    { key: "registerPatient", icon: Users, label: "Register patient", onClick: props.registerPatient },
    { key: "bookAppointment", icon: CalendarDays, label: "Book appointment", onClick: props.bookAppointment },
    { key: "checkInPatient", icon: CheckCircle2, label: "Check-in", onClick: props.checkInPatient },
    { key: "startConsultation", icon: Stethoscope, label: "Start consult", onClick: props.startConsultation },
    { key: "completeConsultation", icon: ClipboardList, label: "Complete consult", onClick: props.completeConsultation },
    { key: "generatePrescription", icon: Pill, label: "Prescription", onClick: props.generatePrescription },
    { key: "requestLab", icon: FlaskConical, label: "Lab request", onClick: props.requestLab },
    { key: "uploadLabReport", icon: FlaskConical, label: "Upload lab", onClick: props.uploadLabReport },
    { key: "dispenseMedicine", icon: Pill, label: "Dispense", onClick: props.dispenseMedicine },
    { key: "createBill", icon: ReceiptText, label: "Create bill", onClick: props.createBill },
    { key: "receivePayment", icon: BadgeIndianRupee, label: "Receive payment", onClick: props.receivePayment },
  ] satisfies Array<{ key: WorkflowActionKey; icon: LucideIcon; label: string; onClick: () => void }>).filter((action) => props.allowedActions.includes(action.key));
  const canSee = (card: PortalCardKey) => props.visibleCards.includes(card);

  return (
    <div className="rounded-3xl border border-cyan-100 bg-white p-6 shadow-soft">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-med-700">{props.activeTab}</p>
          <h2 className="mt-2 text-3xl font-black">{props.selectedPatient.name}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{props.selectedPatient.id} · {props.selectedPatient.age} · {props.selectedPatient.gender} · {props.selectedPatient.condition}</p>
        </div>
        <Badge tone={props.selectedPatient.risk}>{props.selectedPatient.risk} risk</Badge>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {actions.map((action) => (
          <ActionButton key={action.key} icon={action.icon} label={action.label} onClick={action.onClick} />
        ))}
        {actions.length === 0 ? (
          <div className="rounded-2xl bg-cyan-50 px-4 py-3 text-sm font-bold text-slate-600">
            This role has read-only access in this portal.
          </div>
        ) : null}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {canSee("appointments") ? (
          <DataCard title="Appointments" icon={CalendarDays}>
            {patientAppointments.map((item) => (
              <Row key={item.id} title={`${item.token} · ${item.time}`} meta={`${item.doctor} · ${item.department}`} status={item.status} />
            ))}
            {patientAppointments.length === 0 ? <EmptyCardLine text="No appointment visible for this role." /> : null}
          </DataCard>
        ) : null}
        {canSee("prescriptions") ? (
          <DataCard title="Prescriptions" icon={Pill}>
            {patientPrescriptions.map((item) => (
              <PrescriptionDetails key={item.id} prescription={item} />
            ))}
            {patientPrescriptions.length === 0 ? <EmptyCardLine text="No prescription visible for this role." /> : null}
          </DataCard>
        ) : null}
        {canSee("laboratory") ? (
          <DataCard title="Laboratory" icon={FlaskConical}>
            {patientLabs.map((item) => <Row key={item.id} title={item.test} meta={item.result} status={item.status} />)}
            {patientLabs.length === 0 ? <EmptyCardLine text="No lab report visible for this role." /> : null}
          </DataCard>
        ) : null}
        {canSee("billing") ? (
          <DataCard title="Billing" icon={ReceiptText}>
            {patientBills.map((item) => <Row key={item.id} title={`${item.id} · Rs. ${item.amount}`} meta={item.items} status={item.status} />)}
            {patientBills.length === 0 ? <EmptyCardLine text="No bill visible for this role." /> : null}
          </DataCard>
        ) : null}
        {canSee("notifications") ? (
          <DataCard title="Notifications" icon={Bell}>
            {props.notifications.slice(0, 5).map((item) => <Row key={item.id} title={item.message} meta={item.channel} status={item.status} />)}
          </DataCard>
        ) : null}
        {canSee("audit") ? (
          <DataCard title="Audit Logs" icon={ShieldCheck}>
            {props.audit.slice(0, 5).map((item) => <Row key={item.id} title={item.action} meta={`${item.module} · ${item.actor}`} status="Logged" />)}
          </DataCard>
        ) : null}
      </div>
    </div>
  );
}

function DataCard({ title, icon: Icon, children }: { title: string; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <article className="rounded-3xl border border-cyan-100 bg-cyan-50 p-5">
      <div className="flex items-center gap-2">
        <Icon className="size-5 text-med-700" />
        <h3 className="font-black">{title}</h3>
      </div>
      <div className="mt-4 space-y-3">{children}</div>
    </article>
  );
}

function EmptyCardLine({ text }: { text: string }) {
  return <div className="rounded-2xl bg-white p-4 text-sm font-bold text-slate-500">{text}</div>;
}

function Row({ title, meta, status }: { title: string; meta: string; status: string }) {
  return (
    <div className="rounded-2xl bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-black">{title}</p>
          <p className="mt-1 text-sm text-slate-600">{meta}</p>
        </div>
        <Badge tone={status}>{status}</Badge>
      </div>
    </div>
  );
}

function PrescriptionDetails({ prescription }: { prescription: CrmPrescription }) {
  return (
    <div className="rounded-2xl bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-black">{prescription.id} - {prescription.medicine}</p>
          <p className="mt-1 text-sm text-slate-600">Prescribed by {prescription.prescribedBy}</p>
        </div>
        <Badge tone={prescription.status}>{prescription.status}</Badge>
      </div>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-xl bg-cyan-50 p-3">
          <dt className="font-black text-med-800">Dosage</dt>
          <dd className="mt-1 text-slate-700">{prescription.dosage}</dd>
        </div>
        <div className="rounded-xl bg-cyan-50 p-3">
          <dt className="font-black text-med-800">Frequency</dt>
          <dd className="mt-1 text-slate-700">{prescription.frequency}</dd>
        </div>
        <div className="rounded-xl bg-cyan-50 p-3">
          <dt className="font-black text-med-800">Duration</dt>
          <dd className="mt-1 text-slate-700">{prescription.duration}</dd>
        </div>
        <div className="rounded-xl bg-cyan-50 p-3">
          <dt className="font-black text-med-800">Instructions</dt>
          <dd className="mt-1 text-slate-700">{prescription.instructions}</dd>
        </div>
      </dl>
    </div>
  );
}
