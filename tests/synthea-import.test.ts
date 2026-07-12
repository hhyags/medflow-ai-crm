import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

describe("Synthea import pipeline", () => {
  it("transforms Synthea CSV into connected MedFlow demo outputs", () => {
    const output = execFileSync(process.execPath, ["scripts/import-synthea.mjs", "--input=data/synthea-sample/csv"], {
      cwd: root,
      encoding: "utf8",
    });
    const result = JSON.parse(output);

    expect(result.ok).toBe(true);
    expect(result.source.type).toBe("synthea-csv");
    expect(result.validation.patients).toBe(500);
    expect(result.validation.appointments).toBe(5000);
    expect(result.validation.prescriptions).toBe(3500);
    expect(result.validation.labReports).toBe(2000);
    expect(result.validation.bills).toBe(3000);
    expect(result.validation.notifications).toBe(1000);

    const jsonPath = join(root, "data/generated/medflow-demo-database.json");
    const validationPath = join(root, "data/generated/medflow-demo-validation.json");
    const sqlPath = join(root, "data/generated/medflow-supabase-seed.sql");

    expect(existsSync(jsonPath)).toBe(true);
    expect(existsSync(validationPath)).toBe(true);
    expect(existsSync(sqlPath)).toBe(true);

    const validation = JSON.parse(readFileSync(validationPath, "utf8"));
    expect(validation.ok).toBe(true);
    expect(readFileSync(sqlPath, "utf8")).toContain("create schema if not exists medflow_demo");
  });
});
