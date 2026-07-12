import { describe, expect, it } from "vitest";
import { can } from "@/lib/rbac";

describe("role permissions", () => {
  it("allows doctors to create prescriptions", () => {
    expect(can("Doctor", "prescriptions", "create")).toBe(true);
  });

  it("does not allow patients to read audit logs", () => {
    expect(can("Patient", "auditLogs", "read")).toBe(false);
  });
});
