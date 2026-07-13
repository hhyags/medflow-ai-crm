export type DemoRole =
  | "Super Admin"
  | "Hospital Admin"
  | "Receptionist"
  | "Doctor"
  | "Nurse"
  | "Laboratory Technician"
  | "Pharmacist"
  | "Billing Executive"
  | "Patient";

export type DemoUser = {
  employeeId: string;
  role: DemoRole;
  department: string;
  name: string;
  profilePhoto: string;
  status: "Active" | "On Duty" | "Available";
  dashboardPath: string;
};

export const demoUsers: DemoUser[] = [
  { employeeId: "SA001", role: "Super Admin", department: "Executive", name: "Aarav Nambiar", profilePhoto: "/demo-avatar.svg", status: "Active", dashboardPath: "/admin" },
  { employeeId: "HA001", role: "Hospital Admin", department: "Hospital Operations", name: "Priya Menon", profilePhoto: "/demo-avatar.svg", status: "Active", dashboardPath: "/dashboard" },
  { employeeId: "REC001", role: "Receptionist", department: "Front Desk", name: "Sneha Kapoor", profilePhoto: "/demo-avatar.svg", status: "On Duty", dashboardPath: "/reception" },
  { employeeId: "DOC001", role: "Doctor", department: "General Medicine", name: "Dr. Meera Iyer", profilePhoto: "/demo-avatar.svg", status: "Available", dashboardPath: "/doctor" },
  { employeeId: "DOC002", role: "Doctor", department: "Cardiology", name: "Dr. Arjun Rao", profilePhoto: "/demo-avatar.svg", status: "Available", dashboardPath: "/doctor" },
  { employeeId: "NUR001", role: "Nurse", department: "Nursing", name: "Anjali Thomas", profilePhoto: "/demo-avatar.svg", status: "On Duty", dashboardPath: "/nurse" },
  { employeeId: "LAB001", role: "Laboratory Technician", department: "Laboratory", name: "Rohan Kulkarni", profilePhoto: "/demo-avatar.svg", status: "On Duty", dashboardPath: "/laboratory" },
  { employeeId: "PHA001", role: "Pharmacist", department: "Pharmacy", name: "Kavya Shah", profilePhoto: "/demo-avatar.svg", status: "On Duty", dashboardPath: "/pharmacy" },
  { employeeId: "BIL001", role: "Billing Executive", department: "Billing", name: "Vikram Jain", profilePhoto: "/demo-avatar.svg", status: "On Duty", dashboardPath: "/billing" },
  { employeeId: "PAT001", role: "Patient", department: "Patient Portal", name: "Aarav Sharma", profilePhoto: "/demo-avatar.svg", status: "Active", dashboardPath: "/patient" },
];

export type DemoSession = Pick<DemoUser, "employeeId" | "role" | "department" | "name" | "profilePhoto" | "status" | "dashboardPath">;

export function findDemoUser(employeeId: string) {
  return demoUsers.find((user) => user.employeeId.toLowerCase() === employeeId.toLowerCase());
}
