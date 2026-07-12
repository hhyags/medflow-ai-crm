import type { Appointment, AuditEvent, Invoice, LabOrder, NotificationMessage, Patient, Prescription } from "@/lib/types";

export type DemoDoctor = {
  id: string;
  name: string;
  department: string;
  phone: string;
  email: string;
  status: "Available" | "In consultation" | "Off duty";
};

export type DemoStaff = {
  id: string;
  name: string;
  role: string;
  department: string;
  phone: string;
  email: string;
  branch: string;
};

export type DemoDepartment = {
  id: string;
  name: string;
  branch: string;
  floor: number;
};

export type DemoBranch = {
  id: string;
  name: string;
  address: string;
};

export type MedicalHistoryRecord = {
  id: string;
  patientId: string;
  condition: string;
  notes: string;
  recordedAt: string;
};

export type PharmacyTransaction = {
  id: string;
  prescriptionId: string;
  inventoryItemId: string;
  patientId: string;
  medicine: string;
  amount: number;
  status: "Dispensed" | "Pending";
};

export type InventoryItem = {
  id: string;
  medicine: string;
  stock: number;
  expiryDate: string;
  batch: string;
};

export type Medicine = {
  id: string;
  name: string;
  category: string;
};

export type LaboratoryTest = {
  id: string;
  name: string;
  sampleType: string;
  price: number;
};

export type DemoDatabase = {
  branches: DemoBranch[];
  departments: DemoDepartment[];
  doctors: DemoDoctor[];
  nurses: DemoStaff[];
  receptionists: DemoStaff[];
  laboratoryStaff: DemoStaff[];
  pharmacists: DemoStaff[];
  billingStaff: DemoStaff[];
  patients: Patient[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  labOrders: LabOrder[];
  pharmacyTransactions: PharmacyTransaction[];
  invoices: Invoice[];
  notifications: NotificationMessage[];
  medicalHistory: MedicalHistoryRecord[];
  followUps: Appointment[];
  inventory: InventoryItem[];
  medicines: Medicine[];
  laboratoryTests: LaboratoryTest[];
  auditEvents: AuditEvent[];
};

const firstNames = ["Aarav", "Vivaan", "Aditya", "Arjun", "Sai", "Reyansh", "Ayaan", "Krishna", "Ishaan", "Kabir", "Ananya", "Diya", "Ira", "Myra", "Sara", "Aadhya", "Kiara", "Nisha", "Meera", "Kavya"];
const lastNames = ["Sharma", "Rao", "Patel", "Iyer", "Nair", "Menon", "Kapoor", "Gupta", "Jain", "Kulkarni", "Thomas", "Fernandes", "Khan", "Das", "Reddy", "Pillai"];
const departmentNames = ["General Medicine", "Cardiology", "Orthopedics", "Pediatrics", "Neurology", "Dermatology", "ENT", "Gynecology", "Emergency", "Radiology", "Pathology", "Pharmacy", "Billing", "Nursing", "Administration"];
const diseases = ["Type 2 diabetes", "Hypertension", "Migraine", "Asthma", "Viral fever", "Back pain", "Anemia", "Thyroid disorder", "Gastritis", "Seasonal allergy", "Chest discomfort", "Post-operative review"];
const medicineNames = ["Paracetamol", "Metformin", "Amlodipine", "Atorvastatin", "Pantoprazole", "Azithromycin", "Cetirizine", "Vitamin D3", "Losartan", "Salbutamol", "Amoxicillin", "Ibuprofen"];
const labTestNames = ["CBC", "HbA1c", "Lipid Profile", "Liver Function Test", "Renal Function Test", "Thyroid Profile", "ECG", "Urine Routine", "CRP", "Blood Sugar Fasting"];

function pick<T>(items: T[], index: number) {
  return items[index % items.length];
}

function pad(prefix: string, value: number, width = 4) {
  return `${prefix}${String(value).padStart(width, "0")}`;
}

function name(index: number) {
  return `${pick(firstNames, index)} ${pick(lastNames, index * 3)}`;
}

function phone(index: number) {
  return `+91 9${String(800000000 + index).slice(0, 9)}`;
}

function email(fullName: string, index: number) {
  return `${fullName.toLowerCase().replace(/\s+/g, ".")}${index}@medflow.demo`;
}

function dateOffset(days: number) {
  const date = new Date("2026-07-06T09:00:00.000Z");
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

export function createDemoDatabase(): DemoDatabase {
  const branches: DemoBranch[] = [
    { id: "BR001", name: "MedFlow Central Hospital", address: "MG Road, Bengaluru, Karnataka" },
    { id: "BR002", name: "MedFlow City Clinic", address: "Anna Salai, Chennai, Tamil Nadu" },
  ];

  const departments = departmentNames.map((dept, index): DemoDepartment => ({
    id: pad("DEP", index + 1, 3),
    name: dept,
    branch: pick(branches, index).name,
    floor: (index % 5) + 1,
  }));

  const doctors = Array.from({ length: 50 }, (_, index): DemoDoctor => {
    const fullName = `Dr. ${name(index + 20)}`;
    return {
      id: pad("DOC", index + 1, 3),
      name: fullName,
      department: pick(departments, index).name,
      phone: phone(index + 100),
      email: email(fullName.replace("Dr. ", ""), index),
      status: index % 5 === 0 ? "In consultation" : "Available",
    };
  });

  const makeStaff = (count: number, prefix: string, role: string, dept: string, offset: number) =>
    Array.from({ length: count }, (_, index): DemoStaff => {
      const fullName = name(index + offset);
      return {
        id: pad(prefix, index + 1, 3),
        name: fullName,
        role,
        department: dept,
        phone: phone(index + offset),
        email: email(fullName, index + offset),
        branch: pick(branches, index).name,
      };
    });

  const nurses = makeStaff(25, "NUR", "Nurse", "Nursing", 300);
  const receptionists = makeStaff(15, "REC", "Receptionist", "Front Desk", 400);
  const laboratoryStaff = makeStaff(20, "LAB", "Laboratory Technician", "Laboratory", 500);
  const pharmacists = makeStaff(15, "PHA", "Pharmacist", "Pharmacy", 600);
  const billingStaff = makeStaff(10, "BIL", "Billing Executive", "Billing", 700);

  const patients = Array.from({ length: 500 }, (_, index): Patient => {
    const fullName = name(index);
    const condition = pick(diseases, index);
    return {
      id: pad("PAT", index + 1, 3),
      name: fullName,
      age: 18 + (index % 72),
      gender: index % 2 === 0 ? "Male" : "Female",
      phone: phone(index),
      condition,
      risk: index % 17 === 0 ? "High" : index % 5 === 0 ? "Medium" : "Low",
      assignedDoctor: pick(doctors, index).name,
      lastVisit: dateOffset(-(index % 45)),
    };
  });

  const medicines = Array.from({ length: 100 }, (_, index): Medicine => ({
    id: pad("MED", index + 1, 3),
    name: `${pick(medicineNames, index)} ${index % 3 === 0 ? "500mg" : index % 3 === 1 ? "250mg" : "10mg"}`,
    category: index % 2 === 0 ? "Tablet" : "Syrup",
  }));

  const laboratoryTests = Array.from({ length: 50 }, (_, index): LaboratoryTest => ({
    id: pad("TST", index + 1, 3),
    name: `${pick(labTestNames, index)} ${index >= labTestNames.length ? "Panel" : ""}`.trim(),
    sampleType: index % 4 === 0 ? "Blood" : index % 4 === 1 ? "Urine" : index % 4 === 2 ? "Imaging" : "Swab",
    price: 300 + (index % 12) * 150,
  }));

  const inventory = Array.from({ length: 500 }, (_, index): InventoryItem => ({
    id: pad("INVSTK", index + 1, 4),
    medicine: pick(medicines, index).name,
    stock: 20 + (index * 7) % 480,
    expiryDate: dateOffset(30 + (index % 500)),
    batch: `B-${2026}-${String(index + 1).padStart(4, "0")}`,
  }));

  const appointments = Array.from({ length: 5000 }, (_, index): Appointment => {
    const patient = pick(patients, index);
    const doctor = pick(doctors, index * 2);
    return {
      id: pad("APT", index + 1, 5),
      patientId: patient.id,
      patient: patient.name,
      clinician: doctor.name,
      department: doctor.department,
      time: `${String(9 + (index % 9)).padStart(2, "0")}:${index % 2 === 0 ? "00" : "30"}`,
      status: index % 11 === 0 ? "Completed" : index % 7 === 0 ? "In consultation" : index % 5 === 0 ? "Checked in" : "Waiting",
    };
  });

  const prescriptions = Array.from({ length: 3500 }, (_, index): Prescription => {
    const patient = pick(patients, index);
    const medicine = pick(medicines, index * 3);
    return {
      id: pad("RX", index + 1, 5),
      patientId: patient.id,
      patientMrn: patient.id,
      patient: patient.name,
      medication: medicine.name,
      dosage: index % 2 === 0 ? "Once daily after food" : "Twice daily for 5 days",
      note: `Prescribed for ${patient.condition}. Review if symptoms persist.`,
      status: index % 4 === 0 ? "Dispensed" : "Sent to pharmacy",
    };
  });

  const labOrders = Array.from({ length: 2000 }, (_, index): LabOrder => {
    const patient = pick(patients, index);
    const test = pick(laboratoryTests, index);
    return {
      id: pad("LABR", index + 1, 5),
      patientId: patient.id,
      patientMrn: patient.id,
      patient: patient.name,
      testName: test.name,
      status: index % 3 === 0 ? "Reported" : index % 3 === 1 ? "Processing" : "Ordered",
      abnormal: index % 13 === 0,
      resultSummary: index % 3 === 0 ? `${test.name} completed. ${index % 13 === 0 ? "Abnormal value flagged." : "Within expected range."}` : undefined,
    };
  });

  const pharmacyTransactions = Array.from({ length: 1500 }, (_, index): PharmacyTransaction => {
    const rx = pick(prescriptions, index);
    const item = pick(inventory, index);
    return {
      id: pad("PHT", index + 1, 5),
      prescriptionId: rx.id,
      inventoryItemId: item.id,
      patientId: rx.patientId,
      medicine: rx.medication,
      amount: 80 + (index % 40) * 12,
      status: index % 5 === 0 ? "Pending" : "Dispensed",
    };
  });

  const invoices = Array.from({ length: 3000 }, (_, index): Invoice => {
    const patient = pick(patients, index);
    const appointment = pick(appointments, index);
    const pharmacy = pick(pharmacyTransactions, index);
    return {
      id: pad("BIL", index + 1, 5),
      patientId: patient.id,
      patientMrn: patient.id,
      patient: patient.name,
      amount: 500 + ((index * 137) % 24000) + pharmacy.amount,
      status: index % 8 === 0 ? "Pending" : "Paid",
      description: `${appointment.department} consultation, pharmacy, and service charges`,
    };
  });

  const notifications = Array.from({ length: 1000 }, (_, index): NotificationMessage => {
    const patient = pick(patients, index);
    return {
      id: pad("NTF", index + 1, 5),
      patientId: patient.id,
      channel: index % 4 === 0 ? "Email" : index % 4 === 1 ? "SMS" : index % 4 === 2 ? "WhatsApp" : "Push",
      template: pick(["Appointment Reminder", "Medicine Reminder", "Lab Ready", "Follow-up", "Billing Reminder", "Birthday Wish"], index),
      recipient: index % 4 === 0 ? email(patient.name, index) : patient.phone,
      status: index % 10 === 0 ? "Queued" : "Delivered",
      createdAt: `${dateOffset(-(index % 20))} ${String(9 + (index % 9)).padStart(2, "0")}:00`,
    };
  });

  const medicalHistory = Array.from({ length: 500 }, (_, index): MedicalHistoryRecord => {
    const patient = patients[index];
    return {
      id: pad("HIS", index + 1, 4),
      patientId: patient.id,
      condition: patient.condition,
      notes: `${patient.name} has history of ${patient.condition}. Current risk level: ${patient.risk}.`,
      recordedAt: patient.lastVisit,
    };
  });

  const followUps = Array.from({ length: 1000 }, (_, index): Appointment => {
    const patient = pick(patients, index);
    const doctor = pick(doctors, index);
    return {
      id: pad("FUP", index + 1, 5),
      patientId: patient.id,
      patient: patient.name,
      clinician: doctor.name,
      department: doctor.department,
      time: `${String(10 + (index % 7)).padStart(2, "0")}:15`,
      status: "Waiting",
    };
  });

  const auditEvents = Array.from({ length: 250 }, (_, index): AuditEvent => ({
    id: pad("EVT", index + 1, 5),
    actor: pick([...doctors.map((doctor) => doctor.name), ...receptionists.map((staff) => staff.name)], index),
    action: pick(["Patient record viewed", "Appointment updated", "Invoice generated", "Lab report uploaded", "Prescription dispensed"], index),
    module: pick(["Patients", "Appointments", "Billing", "Laboratory", "Pharmacy", "EMR"], index),
    timestamp: `${dateOffset(-(index % 15))} ${String(8 + (index % 10)).padStart(2, "0")}:30`,
    severity: index % 19 === 0 ? "Review" : "Info",
  }));

  return {
    branches,
    departments,
    doctors,
    nurses,
    receptionists,
    laboratoryStaff,
    pharmacists,
    billingStaff,
    patients,
    appointments,
    prescriptions,
    labOrders,
    pharmacyTransactions,
    invoices,
    notifications,
    medicalHistory,
    followUps,
    inventory,
    medicines,
    laboratoryTests,
    auditEvents,
  };
}
