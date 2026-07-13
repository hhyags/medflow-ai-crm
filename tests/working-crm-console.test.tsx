import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { WorkingCrmConsole } from "@/components/working-crm-console";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe("Working CRM console", () => {
  beforeEach(() => {
    window.sessionStorage.setItem("medflow-demo-session", JSON.stringify({
      employeeId: "SA001",
      role: "Super Admin",
      department: "Executive",
      name: "Aarav Nambiar",
      profilePhoto: "/demo-avatar.svg",
      status: "Active",
      dashboardPath: "/crm",
    }));
  });

  it("runs a visible end-to-end workflow from one button", () => {
    render(<WorkingCrmConsole initialRole="Super Admin" />);

    fireEvent.click(screen.getByRole("button", { name: /Run full workflow/i }));

    expect(screen.getAllByText(/Workflow Patient/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Full workflow executed/i)).toBeInTheDocument();
    expect(screen.getByText(/Consultation \+ prescription \+ CBC lab report/i)).toBeInTheDocument();
  });

  it("shows detailed prescription fields", () => {
    render(<WorkingCrmConsole initialRole="Super Admin" />);

    fireEvent.click(screen.getByRole("button", { name: /^Prescription$/i }));

    expect(screen.getAllByText(/Dosage/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Frequency/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Duration/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Instructions/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Prescribed by/i).length).toBeGreaterThan(0);
  });

  it("locks the console to the sanitized session role", async () => {
    window.sessionStorage.setItem("medflow-demo-session", JSON.stringify({
      employeeId: "DOC001",
      role: "Doctor",
      department: "General Medicine",
      name: "Dr. Meera Iyer",
      profilePhoto: "/demo-avatar.svg",
      status: "Available",
      dashboardPath: "/crm",
    }));

    render(<WorkingCrmConsole initialRole="Super Admin" />);

    expect(await screen.findByText(/DOC001 - Doctor/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/Switch demo role/i)).not.toBeInTheDocument();
  });

  it("shows doctor controls without reception or billing controls", async () => {
    window.sessionStorage.setItem("medflow-demo-session", JSON.stringify({
      employeeId: "DOC001",
      role: "Doctor",
      department: "General Medicine",
      name: "Dr. Meera Iyer",
      profilePhoto: "/demo-avatar.svg",
      status: "Available",
      dashboardPath: "/doctor",
    }));

    render(<WorkingCrmConsole initialRole="Super Admin" />);

    expect(await screen.findByText(/DOC001 - Doctor/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Start consult/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Prescription$/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Register patient/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Receive payment/i })).not.toBeInTheDocument();
  });

  it("shows patient portal controls without staff-only actions or audit logs", async () => {
    window.sessionStorage.setItem("medflow-demo-session", JSON.stringify({
      employeeId: "PAT001",
      role: "Patient",
      department: "Patient Portal",
      name: "Aarav Sharma",
      profilePhoto: "/demo-avatar.svg",
      status: "Active",
      dashboardPath: "/patient",
    }));

    render(<WorkingCrmConsole initialRole="Super Admin" />);

    expect(await screen.findByText(/PAT001 - Patient/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Book appointment/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Prescription/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Audit Logs/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Dev Patel/i)).not.toBeInTheDocument();
  });
});
