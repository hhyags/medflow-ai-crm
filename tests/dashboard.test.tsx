import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import DashboardPage from "@/app/dashboard/page";

vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
}));

describe("Dashboard page", () => {
  it("renders the command center headline", () => {
    render(<DashboardPage />);
    expect(screen.getByRole("heading", { name: /MedFlow operational dashboard/i })).toBeInTheDocument();
  });
});
