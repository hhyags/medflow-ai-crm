import {
  Activity,
  Bell,
  Bot,
  CalendarDays,
  ClipboardList,
  CreditCard,
  FileText,
  FlaskConical,
  LayoutDashboard,
  LockKeyhole,
  Package,
  Pill,
  Settings,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import type { DemoRole } from "@/lib/demo-auth";

export const navigation = [
  { href: "/crm", label: "CRM Console", icon: Bot },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/reception", label: "Reception", icon: CalendarDays },
  { href: "/doctor", label: "Doctor", icon: Stethoscope },
  { href: "/nurse", label: "Nurse", icon: ClipboardList },
  { href: "/patient", label: "Patient", icon: Users },
  { href: "/admin", label: "Admin", icon: ShieldCheck },
  { href: "/patients", label: "Patients", icon: Users },
  { href: "/appointments", label: "Appointments", icon: CalendarDays },
  { href: "/emr", label: "EMR", icon: FileText },
  { href: "/prescriptions", label: "Prescriptions", icon: Pill },
  { href: "/laboratory", label: "Laboratory", icon: FlaskConical },
  { href: "/pharmacy", label: "Pharmacy", icon: Package },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/reports", label: "Reports", icon: ClipboardList },
  { href: "/analytics", label: "Analytics", icon: Activity },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/audit-logs", label: "Audit Logs", icon: ShieldCheck },
];

export const roleNavigation: Record<DemoRole, string[]> = {
  "Super Admin": navigation.map((item) => item.href),
  "Hospital Admin": ["/crm", "/dashboard", "/admin", "/reception", "/doctor", "/nurse", "/laboratory", "/pharmacy", "/billing", "/patients", "/appointments", "/reports", "/analytics", "/notifications", "/settings", "/audit-logs"],
  Receptionist: ["/crm", "/reception", "/patients", "/appointments", "/billing", "/notifications"],
  Doctor: ["/crm", "/doctor", "/patients", "/emr", "/prescriptions", "/laboratory", "/appointments", "/reports", "/notifications"],
  Nurse: ["/crm", "/nurse", "/patients", "/emr", "/laboratory", "/appointments", "/notifications"],
  "Laboratory Technician": ["/crm", "/laboratory", "/patients", "/reports", "/notifications"],
  Pharmacist: ["/crm", "/pharmacy", "/prescriptions", "/billing", "/reports", "/notifications"],
  "Billing Executive": ["/crm", "/billing", "/patients", "/reports", "/analytics", "/notifications"],
  Patient: ["/crm", "/patient", "/appointments", "/prescriptions", "/laboratory", "/billing", "/notifications"],
};

export const productModules = [
  {
    title: "Authentication & RBAC",
    href: "/settings",
    description: "Role-based access for admin, doctors, reception, patient, pharmacy, and lab users.",
    icon: LockKeyhole,
  },
  {
    title: "Doctor Portal",
    href: "/emr",
    description: "Clinical workspace for EMR review, digital prescriptions, consultations, and follow-ups.",
    icon: Stethoscope,
  },
  {
    title: "Patient & Reception",
    href: "/patients",
    description: "Registration, appointment lifecycle, queue visibility, and patient profile management.",
    icon: Users,
  },
  {
    title: "AI Assistant",
    href: "/analytics",
    description: "Triage suggestions, follow-up prompts, analytics summaries, and workflow recommendations.",
    icon: Bot,
  },
];
