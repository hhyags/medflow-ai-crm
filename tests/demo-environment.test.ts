import { describe, expect, it } from "vitest";
import { demoUsers, findDemoUser } from "@/lib/demo-auth";
import { createDemoDatabase } from "@/lib/demo-database";

describe("college demo environment", () => {
  it("supports required demo login credentials", () => {
    expect(findDemoUser("SA001")?.dashboardPath).toBe("/admin");
    expect(findDemoUser("REC001")?.dashboardPath).toBe("/reception");
    expect(findDemoUser("DOC001")?.dashboardPath).toBe("/doctor");
    expect(findDemoUser("PAT001")?.dashboardPath).toBe("/patient");
    expect(findDemoUser("DOC001")?.role).toBe("Doctor");
    expect(findDemoUser("PAT001")?.role).toBe("Patient");
    expect(JSON.stringify(demoUsers)).not.toContain("demo123");
    expect(demoUsers).toHaveLength(10);
  });

  it("generates the required self-contained data volume", () => {
    const db = createDemoDatabase();

    expect(db.patients).toHaveLength(500);
    expect(db.doctors).toHaveLength(50);
    expect(db.nurses).toHaveLength(25);
    expect(db.receptionists).toHaveLength(15);
    expect(db.laboratoryStaff).toHaveLength(20);
    expect(db.pharmacists).toHaveLength(15);
    expect(db.billingStaff).toHaveLength(10);
    expect(db.departments).toHaveLength(15);
    expect(db.branches).toHaveLength(2);
    expect(db.appointments).toHaveLength(5000);
    expect(db.prescriptions).toHaveLength(3500);
    expect(db.labOrders).toHaveLength(2000);
    expect(db.pharmacyTransactions).toHaveLength(1500);
    expect(db.invoices).toHaveLength(3000);
    expect(db.notifications).toHaveLength(1000);
    expect(db.medicalHistory).toHaveLength(500);
    expect(db.followUps).toHaveLength(1000);
    expect(db.inventory).toHaveLength(500);
    expect(db.medicines).toHaveLength(100);
    expect(db.laboratoryTests).toHaveLength(50);
  });

  it("keeps core records connected", () => {
    const db = createDemoDatabase();
    const patientIds = new Set(db.patients.map((patient) => patient.id));
    const prescriptionIds = new Set(db.prescriptions.map((prescription) => prescription.id));

    expect(db.appointments.every((appointment) => appointment.patientId && patientIds.has(appointment.patientId))).toBe(true);
    expect(db.prescriptions.every((prescription) => patientIds.has(prescription.patientId))).toBe(true);
    expect(db.labOrders.every((order) => patientIds.has(order.patientId))).toBe(true);
    expect(db.invoices.every((invoice) => patientIds.has(invoice.patientId))).toBe(true);
    expect(db.pharmacyTransactions.every((transaction) => prescriptionIds.has(transaction.prescriptionId))).toBe(true);
  });
});
