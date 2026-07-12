import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { demoUsers } from "@/lib/demo-auth";

const root = process.cwd();

function readProjectFile(path: string) {
  return readFileSync(join(root, path), "utf8");
}

describe("client-side security rules", () => {
  it("does not expose demo passwords in public demo users", () => {
    expect(JSON.stringify(demoUsers)).not.toContain("demo123");
  });

  it("does not use browser console debugging in application source", () => {
    const files = [
      "components/demo-login-form.tsx",
      "components/working-crm-console.tsx",
      "app/actions.ts",
    ];

    for (const file of files) {
      expect(readProjectFile(file)).not.toMatch(/console\.(log|info|debug|trace|table|dir)/);
    }
  });

  it("does not persist the demo session in localStorage", () => {
    expect(readProjectFile("components/demo-login-form.tsx")).not.toContain("localStorage");
    expect(readProjectFile("components/working-crm-console.tsx")).not.toContain("localStorage");
  });

  it("keeps production source maps disabled", () => {
    expect(readProjectFile("next.config.ts")).toContain("productionBrowserSourceMaps: false");
  });
});
