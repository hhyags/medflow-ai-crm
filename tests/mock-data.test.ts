import { describe, expect, it } from "vitest";
import { appointments, patients } from "@/lib/mock-data";

describe("MedFlow seed data", () => {
  it("keeps patient identifiers unique", () => {
    const ids = new Set(patients.map((patient) => patient.id));
    expect(ids.size).toBe(patients.length);
  });

  it("has appointments linked to named patients", () => {
    expect(appointments.every((appointment) => appointment.patient.length > 0)).toBe(true);
  });
});
