import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.cwd());
const args = new Map(process.argv.slice(2).map((arg) => {
  const [key, value = "true"] = arg.replace(/^--/, "").split("=");
  return [key, value];
}));

const inputDir = resolve(root, args.get("input") ?? "data/synthea/csv");
const outputDir = resolve(root, args.get("output") ?? "data/generated");
const targetPatients = Number(args.get("patients") ?? 500);

const firstNames = ["Aarav", "Vivaan", "Aditya", "Arjun", "Sai", "Reyansh", "Ayaan", "Krishna", "Ishaan", "Kabir", "Ananya", "Diya", "Ira", "Myra", "Sara", "Aadhya", "Kiara", "Nisha", "Meera", "Kavya"];
const lastNames = ["Sharma", "Rao", "Patel", "Iyer", "Nair", "Menon", "Kapoor", "Gupta", "Jain", "Kulkarni", "Thomas", "Fernandes", "Khan", "Das", "Reddy", "Pillai"];
const departments = ["General Medicine", "Cardiology", "Orthopedics", "Pediatrics", "Neurology", "Dermatology", "ENT", "Gynecology", "Emergency", "Radiology", "Pathology", "Pharmacy", "Billing", "Nursing", "Administration"];
const medicines = ["Paracetamol 500mg", "Metformin 500mg", "Amlodipine 5mg", "Atorvastatin 10mg", "Pantoprazole 40mg", "Azithromycin 500mg", "Cetirizine 10mg", "Vitamin D3", "Losartan 50mg", "Salbutamol Inhaler"];
const tests = ["CBC", "HbA1c", "Lipid Profile", "Liver Function Test", "Renal Function Test", "Thyroid Profile", "ECG", "Urine Routine", "CRP", "Blood Sugar Fasting"];

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];
    if (char === '"' && quoted && next === '"') {
      value += '"';
      i++;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i++;
      row.push(value);
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }
  if (value.length || row.length) {
    row.push(value);
    rows.push(row);
  }
  const [header = [], ...data] = rows;
  return data.map((cells) => Object.fromEntries(header.map((key, index) => [key, cells[index] ?? ""])));
}

function readCsv(name) {
  const path = join(inputDir, name);
  if (!existsSync(path)) return [];
  return parseCsv(readFileSync(path, "utf8"));
}

function pick(items, index) {
  return items[index % items.length];
}

function pad(prefix, value, width = 3) {
  return `${prefix}${String(value).padStart(width, "0")}`;
}

function indianName(index) {
  return `${pick(firstNames, index)} ${pick(lastNames, index * 3)}`;
}

function phone(index) {
  return `+91 9${String(800000000 + index).slice(0, 9)}`;
}

function dateOffset(days) {
  const date = new Date("2026-07-12T09:00:00.000Z");
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function ageFromBirthdate(birthdate) {
  if (!birthdate) return 35;
  const birth = new Date(birthdate);
  if (Number.isNaN(birth.getTime())) return 35;
  return Math.max(0, new Date("2026-07-12").getFullYear() - birth.getFullYear());
}

function safeDescription(value, fallback) {
  return String(value ?? "").trim() || fallback;
}

function uniqueBy(items, keyFn) {
  const seen = new Set();
  const output = [];
  for (const item of items) {
    const key = keyFn(item);
    if (seen.has(key)) continue;
    seen.add(key);
    output.push(item);
  }
  return output;
}

function transformSynthea() {
  const synthea = {
    patients: readCsv("patients.csv"),
    providers: readCsv("providers.csv"),
    encounters: readCsv("encounters.csv"),
    conditions: readCsv("conditions.csv"),
    medications: readCsv("medications.csv"),
    observations: readCsv("observations.csv"),
    allergies: readCsv("allergies.csv"),
    procedures: readCsv("procedures.csv"),
    careplans: readCsv("careplans.csv"),
    immunizations: readCsv("immunizations.csv"),
  };

  const branches = [
    { id: "BR001", name: "MedFlow Central Hospital", address: "MG Road, Bengaluru, Karnataka" },
    { id: "BR002", name: "MedFlow City Clinic", address: "Anna Salai, Chennai, Tamil Nadu" },
  ];
  const departmentRows = departments.map((name, index) => ({ id: pad("DEP", index + 1), name, branchId: pick(branches, index).id }));

  const sourcePatients = synthea.patients.length ? synthea.patients : [];
  const importedPatients = sourcePatients.slice(0, targetPatients).map((row, index) => {
    const fullName = `${safeDescription(row.FIRST, pick(firstNames, index))} ${safeDescription(row.LAST, pick(lastNames, index))}`.trim();
    return {
      id: pad("PAT", index + 1),
      sourceId: row.Id || `synthea-generated-${index + 1}`,
      name: fullName,
      age: ageFromBirthdate(row.BIRTHDATE),
      gender: row.GENDER === "F" ? "Female" : row.GENDER === "M" ? "Male" : "Not specified",
      phone: phone(index),
      email: `${fullName.toLowerCase().replace(/\s+/g, ".")}${index}@medflow.demo`,
      address: safeDescription(row.ADDRESS, `${index + 1} Demo Street`),
      city: safeDescription(row.CITY, pick(["Bengaluru", "Chennai", "Pune", "Hyderabad"], index)),
      state: safeDescription(row.STATE, pick(["Karnataka", "Tamil Nadu", "Maharashtra", "Telangana"], index)),
      bloodGroup: pick(["A+", "B+", "O+", "AB+", "A-", "B-"], index),
      emergencyContact: phone(index + 500),
      risk: index % 17 === 0 ? "High" : index % 5 === 0 ? "Medium" : "Low",
    };
  });

  while (importedPatients.length < targetPatients) {
    const index = importedPatients.length;
    const fullName = indianName(index);
    importedPatients.push({
      id: pad("PAT", index + 1),
      sourceId: `generated-patient-${index + 1}`,
      name: fullName,
      age: 18 + (index % 72),
      gender: index % 2 === 0 ? "Female" : "Male",
      phone: phone(index),
      email: `${fullName.toLowerCase().replace(/\s+/g, ".")}${index}@medflow.demo`,
      address: `${index + 10} Park Road`,
      city: pick(["Bengaluru", "Chennai", "Pune", "Hyderabad"], index),
      state: pick(["Karnataka", "Tamil Nadu", "Maharashtra", "Telangana"], index),
      bloodGroup: pick(["A+", "B+", "O+", "AB+", "A-", "B-"], index),
      emergencyContact: phone(index + 500),
      risk: index % 17 === 0 ? "High" : index % 5 === 0 ? "Medium" : "Low",
    });
  }

  const sourceToPatient = new Map(importedPatients.map((patient) => [patient.sourceId, patient]));

  const doctors = Array.from({ length: 50 }, (_, index) => {
    const provider = synthea.providers[index];
    return {
      id: pad("DOC", index + 1),
      sourceId: provider?.Id ?? `generated-provider-${index + 1}`,
      name: provider?.NAME?.startsWith("Dr.") ? provider.NAME : `Dr. ${provider?.NAME ?? indianName(index + 20)}`,
      department: pick(departments.slice(0, 11), index),
      branchId: pick(branches, index).id,
      phone: phone(index + 1000),
      email: `doctor${index + 1}@medflow.demo`,
      availability: index % 6 === 0 ? "In consultation" : "Available",
    };
  });
  const providerToDoctor = new Map(doctors.map((doctor) => [doctor.sourceId, doctor]));

  const staff = {
    nurses: Array.from({ length: 25 }, (_, index) => makeStaff("NUR", index, "Nurse", "Nursing", branches)),
    receptionists: Array.from({ length: 20 }, (_, index) => makeStaff("REC", index, "Receptionist", "Front Desk", branches)),
    labStaff: Array.from({ length: 20 }, (_, index) => makeStaff("LAB", index, "Laboratory Technician", "Laboratory", branches)),
    pharmacists: Array.from({ length: 15 }, (_, index) => makeStaff("PHA", index, "Pharmacist", "Pharmacy", branches)),
    billingStaff: Array.from({ length: 10 }, (_, index) => makeStaff("BIL", index, "Billing Executive", "Billing", branches)),
  };

  const medicalHistory = [];
  for (const condition of synthea.conditions) {
    const patient = sourceToPatient.get(condition.PATIENT);
    if (!patient) continue;
    medicalHistory.push({
      id: pad("HIS", medicalHistory.length + 1, 5),
      patientId: patient.id,
      sourceEncounterId: condition.ENCOUNTER,
      type: "Condition",
      description: safeDescription(condition.DESCRIPTION, "Clinical condition"),
      recordedAt: condition.START || dateOffset(-(medicalHistory.length % 60)),
    });
  }
  for (const allergy of synthea.allergies) {
    const patient = sourceToPatient.get(allergy.PATIENT);
    if (!patient) continue;
    medicalHistory.push({
      id: pad("HIS", medicalHistory.length + 1, 5),
      patientId: patient.id,
      sourceEncounterId: allergy.ENCOUNTER,
      type: "Allergy",
      description: safeDescription(allergy.DESCRIPTION, "Allergy"),
      recordedAt: allergy.START || dateOffset(-(medicalHistory.length % 60)),
    });
  }
  while (medicalHistory.length < 500) {
    const patient = pick(importedPatients, medicalHistory.length);
    medicalHistory.push({
      id: pad("HIS", medicalHistory.length + 1, 5),
      patientId: patient.id,
      sourceEncounterId: "",
      type: "Generated History",
      description: pick(["Hypertension follow-up", "Diabetes review", "Annual wellness visit", "Cardiology screening"], medicalHistory.length),
      recordedAt: dateOffset(-(medicalHistory.length % 180)),
    });
  }

  const appointments = [];
  for (const encounter of synthea.encounters) {
    const patient = sourceToPatient.get(encounter.PATIENT);
    if (!patient) continue;
    const doctor = providerToDoctor.get(encounter.PROVIDER) ?? pick(doctors, appointments.length);
    appointments.push({
      id: pad("APT", appointments.length + 1, 5),
      sourceEncounterId: encounter.Id,
      patientId: patient.id,
      doctorId: doctor.id,
      patientName: patient.name,
      doctorName: doctor.name,
      department: doctor.department,
      token: `T-${100 + appointments.length + 1}`,
      appointmentDate: (encounter.START || dateOffset(appointments.length % 30)).slice(0, 10),
      time: (encounter.START || "2026-07-12T09:30:00Z").slice(11, 16),
      status: appointments.length % 5 === 0 ? "Completed" : "Booked",
      reason: safeDescription(encounter.REASONDESCRIPTION || encounter.DESCRIPTION, "Consultation"),
    });
  }
  while (appointments.length < 5000) {
    const patient = pick(importedPatients, appointments.length);
    const doctor = pick(doctors, appointments.length);
    appointments.push({
      id: pad("APT", appointments.length + 1, 5),
      sourceEncounterId: "",
      patientId: patient.id,
      doctorId: doctor.id,
      patientName: patient.name,
      doctorName: doctor.name,
      department: doctor.department,
      token: `T-${100 + appointments.length + 1}`,
      appointmentDate: dateOffset((appointments.length % 60) - 30),
      time: `${String(9 + (appointments.length % 8)).padStart(2, "0")}:${appointments.length % 2 ? "30" : "00"}`,
      status: appointments.length % 7 === 0 ? "Completed" : appointments.length % 5 === 0 ? "Checked in" : "Booked",
      reason: pick(["General consultation", "Follow-up", "Lab review", "Prescription refill"], appointments.length),
    });
  }

  const prescriptions = [];
  for (const medication of synthea.medications) {
    const patient = sourceToPatient.get(medication.PATIENT);
    if (!patient) continue;
    const appointment = appointments.find((item) => item.sourceEncounterId === medication.ENCOUNTER) ?? pick(appointments, prescriptions.length);
    prescriptions.push({
      id: pad("RX", prescriptions.length + 1, 5),
      patientId: patient.id,
      appointmentId: appointment.id,
      doctorId: appointment.doctorId,
      medicine: safeDescription(medication.DESCRIPTION, pick(medicines, prescriptions.length)),
      dosage: prescriptions.length % 2 ? "Once daily" : "Twice daily after meals",
      duration: prescriptions.length % 3 ? "7 days" : "30 days",
      instructions: "Take as directed by doctor",
      status: prescriptions.length % 4 === 0 ? "Dispensed" : "Generated",
    });
  }
  while (prescriptions.length < 3500) {
    const appointment = pick(appointments, prescriptions.length);
    prescriptions.push({
      id: pad("RX", prescriptions.length + 1, 5),
      patientId: appointment.patientId,
      appointmentId: appointment.id,
      doctorId: appointment.doctorId,
      medicine: pick(medicines, prescriptions.length),
      dosage: prescriptions.length % 2 ? "Once daily" : "Twice daily after meals",
      duration: prescriptions.length % 3 ? "7 days" : "30 days",
      instructions: "Take as directed by doctor",
      status: prescriptions.length % 4 === 0 ? "Dispensed" : "Generated",
    });
  }

  const labReports = [];
  for (const observation of synthea.observations) {
    const patient = sourceToPatient.get(observation.PATIENT);
    if (!patient) continue;
    const appointment = appointments.find((item) => item.sourceEncounterId === observation.ENCOUNTER) ?? pick(appointments, labReports.length);
    labReports.push({
      id: pad("LAB", labReports.length + 1, 5),
      patientId: patient.id,
      appointmentId: appointment.id,
      doctorId: appointment.doctorId,
      testName: safeDescription(observation.DESCRIPTION, pick(tests, labReports.length)),
      value: safeDescription(observation.VALUE, "Normal"),
      unit: observation.UNITS || "",
      status: "Uploaded",
      resultSummary: `${safeDescription(observation.DESCRIPTION, "Observation")} ${safeDescription(observation.VALUE, "Normal")} ${observation.UNITS || ""}`.trim(),
    });
  }
  while (labReports.length < 2000) {
    const appointment = pick(appointments, labReports.length);
    labReports.push({
      id: pad("LAB", labReports.length + 1, 5),
      patientId: appointment.patientId,
      appointmentId: appointment.id,
      doctorId: appointment.doctorId,
      testName: pick(tests, labReports.length),
      value: String(80 + (labReports.length % 40)),
      unit: labReports.length % 2 ? "mg/dL" : "",
      status: labReports.length % 3 ? "Uploaded" : "Requested",
      resultSummary: labReports.length % 3 ? "Report uploaded and available for doctor review" : "Awaiting sample collection",
    });
  }

  const medicinesCatalog = Array.from({ length: 100 }, (_, index) => ({
    id: pad("MED", index + 1),
    name: `${pick(medicines, index)} ${index > medicines.length ? "Pack" : ""}`.trim(),
    category: index % 2 ? "Tablet" : "Syrup",
    gstRate: 12,
  }));
  const inventory = Array.from({ length: 500 }, (_, index) => ({
    id: pad("STK", index + 1, 5),
    medicineId: pick(medicinesCatalog, index).id,
    medicineName: pick(medicinesCatalog, index).name,
    stock: 20 + ((index * 7) % 480),
    batch: `B-${2026}-${String(index + 1).padStart(4, "0")}`,
    expiryDate: dateOffset(30 + (index % 500)),
    supplier: pick(["Bharat Med Supply", "CareWell Pharma", "Arogya Distributors"], index),
  }));

  const bills = Array.from({ length: 3000 }, (_, index) => {
    const appointment = pick(appointments, index);
    const lab = pick(labReports, index);
    const subtotal = 600 + ((index * 137) % 18000);
    const gst = Math.round(subtotal * 0.18);
    return {
      id: pad("BIL", index + 1, 5),
      patientId: appointment.patientId,
      appointmentId: appointment.id,
      labReportId: lab.id,
      amount: subtotal + gst,
      subtotal,
      gst,
      status: index % 8 === 0 ? "Pending" : "Paid",
      paymentMode: pick(["UPI", "Card", "Cash", "Insurance"], index),
      description: `${appointment.department} consultation and services`,
    };
  });

  const notifications = Array.from({ length: 1000 }, (_, index) => {
    const appointment = pick(appointments, index);
    return {
      id: pad("NTF", index + 1, 5),
      patientId: appointment.patientId,
      channel: pick(["SMS", "WhatsApp", "Email", "Push"], index),
      message: pick(["Appointment reminder", "Medicine reminder", "Lab report ready", "Billing reminder", "Follow-up reminder"], index),
      status: index % 10 === 0 ? "Queued" : "Delivered",
      createdAt: `${dateOffset(-(index % 20))} ${appointment.time}`,
    };
  });

  const followUps = Array.from({ length: 500 }, (_, index) => {
    const appointment = pick(appointments, index);
    return {
      id: pad("FUP", index + 1, 5),
      patientId: appointment.patientId,
      doctorId: appointment.doctorId,
      appointmentDate: dateOffset(7 + (index % 60)),
      reason: "Follow-up visit",
      status: "Booked",
    };
  });

  const auditLogs = Array.from({ length: 500 }, (_, index) => ({
    id: pad("AUD", index + 1, 5),
    actor: pick([...doctors.map((doctor) => doctor.name), ...staff.receptionists.map((item) => item.name)], index),
    module: pick(["Patients", "Appointments", "Billing", "Laboratory", "Pharmacy", "Reports"], index),
    action: pick(["Viewed record", "Updated appointment", "Generated invoice", "Uploaded report", "Dispensed medicine"], index),
    createdAt: `${dateOffset(-(index % 30))} ${String(9 + (index % 8)).padStart(2, "0")}:00`,
  }));

  return {
    source: {
      type: synthea.patients.length ? "synthea-csv" : "generated-fallback",
      inputDir,
      counts: Object.fromEntries(Object.entries(synthea).map(([key, value]) => [key, value.length])),
    },
    branches,
    departments: departmentRows,
    doctors,
    ...staff,
    patients: importedPatients,
    medicalHistory: medicalHistory.slice(0, 500),
    appointments,
    prescriptions,
    labReports,
    bills,
    inventory,
    medicines: medicinesCatalog,
    notifications,
    followUps,
    auditLogs,
    analytics: {
      totalPatients: importedPatients.length,
      totalAppointments: appointments.length,
      totalRevenue: bills.filter((bill) => bill.status === "Paid").reduce((sum, bill) => sum + bill.amount, 0),
      pendingBills: bills.filter((bill) => bill.status === "Pending").length,
      labReportsUploaded: labReports.filter((report) => report.status === "Uploaded").length,
    },
  };
}

function makeStaff(prefix, index, role, department, branches) {
  const fullName = indianName(index + prefix.charCodeAt(0));
  return {
    id: pad(prefix, index + 1),
    name: fullName,
    role,
    department,
    branchId: pick(branches, index).id,
    phone: phone(index + 2000),
    email: `${fullName.toLowerCase().replace(/\s+/g, ".")}${index}@medflow.demo`,
  };
}

function validateDatabase(db) {
  const patientIds = new Set(db.patients.map((item) => item.id));
  const doctorIds = new Set(db.doctors.map((item) => item.id));
  const appointmentIds = new Set(db.appointments.map((item) => item.id));
  const labIds = new Set(db.labReports.map((item) => item.id));

  const errors = [];
  for (const appointment of db.appointments) {
    if (!patientIds.has(appointment.patientId)) errors.push(`Appointment ${appointment.id} has invalid patient`);
    if (!doctorIds.has(appointment.doctorId)) errors.push(`Appointment ${appointment.id} has invalid doctor`);
  }
  for (const prescription of db.prescriptions) {
    if (!patientIds.has(prescription.patientId)) errors.push(`Prescription ${prescription.id} has invalid patient`);
    if (!appointmentIds.has(prescription.appointmentId)) errors.push(`Prescription ${prescription.id} has invalid appointment`);
  }
  for (const lab of db.labReports) {
    if (!patientIds.has(lab.patientId)) errors.push(`Lab ${lab.id} has invalid patient`);
    if (!appointmentIds.has(lab.appointmentId)) errors.push(`Lab ${lab.id} has invalid appointment`);
  }
  for (const bill of db.bills) {
    if (!patientIds.has(bill.patientId)) errors.push(`Bill ${bill.id} has invalid patient`);
    if (!appointmentIds.has(bill.appointmentId)) errors.push(`Bill ${bill.id} has invalid appointment`);
    if (!labIds.has(bill.labReportId)) errors.push(`Bill ${bill.id} has invalid lab report`);
  }

  return {
    ok: errors.length === 0,
    errors: errors.slice(0, 25),
    checked: {
      patients: db.patients.length,
      appointments: db.appointments.length,
      prescriptions: db.prescriptions.length,
      labReports: db.labReports.length,
      bills: db.bills.length,
      notifications: db.notifications.length,
    },
  };
}

function sqlString(value) {
  return `'${String(value ?? "").replace(/'/g, "''")}'`;
}

function createSeedSql(db) {
  const lines = [
    "-- MedFlow demo seed generated from Synthea CSV transforms.",
    "-- Safe for Supabase/PostgreSQL demo environments.",
    "create schema if not exists medflow_demo;",
    "drop table if exists medflow_demo.notifications, medflow_demo.bills, medflow_demo.lab_reports, medflow_demo.prescriptions, medflow_demo.appointments, medflow_demo.medical_history, medflow_demo.patients, medflow_demo.doctors, medflow_demo.departments, medflow_demo.branches cascade;",
    "create table medflow_demo.branches (id text primary key, name text not null, address text not null);",
    "create table medflow_demo.departments (id text primary key, name text not null, branch_id text references medflow_demo.branches(id));",
    "create table medflow_demo.doctors (id text primary key, name text not null, department text not null, branch_id text references medflow_demo.branches(id));",
    "create table medflow_demo.patients (id text primary key, name text not null, age int, gender text, phone text, city text, state text, risk text);",
    "create table medflow_demo.medical_history (id text primary key, patient_id text references medflow_demo.patients(id), type text, description text, recorded_at date);",
    "create table medflow_demo.appointments (id text primary key, patient_id text references medflow_demo.patients(id), doctor_id text references medflow_demo.doctors(id), token text, appointment_date date, time text, status text, reason text);",
    "create table medflow_demo.prescriptions (id text primary key, patient_id text references medflow_demo.patients(id), appointment_id text references medflow_demo.appointments(id), doctor_id text references medflow_demo.doctors(id), medicine text, dosage text, duration text, status text);",
    "create table medflow_demo.lab_reports (id text primary key, patient_id text references medflow_demo.patients(id), appointment_id text references medflow_demo.appointments(id), doctor_id text references medflow_demo.doctors(id), test_name text, value text, unit text, status text, result_summary text);",
    "create table medflow_demo.bills (id text primary key, patient_id text references medflow_demo.patients(id), appointment_id text references medflow_demo.appointments(id), lab_report_id text references medflow_demo.lab_reports(id), subtotal numeric, gst numeric, amount numeric, status text, payment_mode text);",
    "create table medflow_demo.notifications (id text primary key, patient_id text references medflow_demo.patients(id), channel text, message text, status text, created_at text);",
  ];

  for (const row of db.branches) lines.push(`insert into medflow_demo.branches values (${sqlString(row.id)}, ${sqlString(row.name)}, ${sqlString(row.address)});`);
  for (const row of db.departments) lines.push(`insert into medflow_demo.departments values (${sqlString(row.id)}, ${sqlString(row.name)}, ${sqlString(row.branchId)});`);
  for (const row of db.doctors) lines.push(`insert into medflow_demo.doctors values (${sqlString(row.id)}, ${sqlString(row.name)}, ${sqlString(row.department)}, ${sqlString(row.branchId)});`);
  for (const row of db.patients) lines.push(`insert into medflow_demo.patients values (${sqlString(row.id)}, ${sqlString(row.name)}, ${Number(row.age)}, ${sqlString(row.gender)}, ${sqlString(row.phone)}, ${sqlString(row.city)}, ${sqlString(row.state)}, ${sqlString(row.risk)});`);
  for (const row of db.medicalHistory) lines.push(`insert into medflow_demo.medical_history values (${sqlString(row.id)}, ${sqlString(row.patientId)}, ${sqlString(row.type)}, ${sqlString(row.description)}, ${sqlString(row.recordedAt)});`);
  for (const row of db.appointments) lines.push(`insert into medflow_demo.appointments values (${sqlString(row.id)}, ${sqlString(row.patientId)}, ${sqlString(row.doctorId)}, ${sqlString(row.token)}, ${sqlString(row.appointmentDate)}, ${sqlString(row.time)}, ${sqlString(row.status)}, ${sqlString(row.reason)});`);
  for (const row of db.prescriptions) lines.push(`insert into medflow_demo.prescriptions values (${sqlString(row.id)}, ${sqlString(row.patientId)}, ${sqlString(row.appointmentId)}, ${sqlString(row.doctorId)}, ${sqlString(row.medicine)}, ${sqlString(row.dosage)}, ${sqlString(row.duration)}, ${sqlString(row.status)});`);
  for (const row of db.labReports) lines.push(`insert into medflow_demo.lab_reports values (${sqlString(row.id)}, ${sqlString(row.patientId)}, ${sqlString(row.appointmentId)}, ${sqlString(row.doctorId)}, ${sqlString(row.testName)}, ${sqlString(row.value)}, ${sqlString(row.unit)}, ${sqlString(row.status)}, ${sqlString(row.resultSummary)});`);
  for (const row of db.bills) lines.push(`insert into medflow_demo.bills values (${sqlString(row.id)}, ${sqlString(row.patientId)}, ${sqlString(row.appointmentId)}, ${sqlString(row.labReportId)}, ${Number(row.subtotal)}, ${Number(row.gst)}, ${Number(row.amount)}, ${sqlString(row.status)}, ${sqlString(row.paymentMode)});`);
  for (const row of db.notifications) lines.push(`insert into medflow_demo.notifications values (${sqlString(row.id)}, ${sqlString(row.patientId)}, ${sqlString(row.channel)}, ${sqlString(row.message)}, ${sqlString(row.status)}, ${sqlString(row.createdAt)});`);

  return lines.join("\n") + "\n";
}

mkdirSync(outputDir, { recursive: true });
const db = transformSynthea();
const validation = validateDatabase(db);

writeFileSync(join(outputDir, "medflow-demo-database.json"), JSON.stringify(db, null, 2));
writeFileSync(join(outputDir, "medflow-demo-validation.json"), JSON.stringify(validation, null, 2));
writeFileSync(join(outputDir, "medflow-supabase-seed.sql"), createSeedSql(db));

if (!validation.ok) {
  process.stderr.write(`MedFlow Synthea import validation failed:\n${validation.errors.join("\n")}\n`);
  process.exit(1);
}

process.stdout.write(JSON.stringify({
  ok: true,
  source: db.source,
  outputDir,
  validation: validation.checked,
  files: ["medflow-demo-database.json", "medflow-demo-validation.json", "medflow-supabase-seed.sql"],
}, null, 2));
process.stdout.write("\n");
