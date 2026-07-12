import type { Role } from "@/lib/types";

export type Permission = "read" | "create" | "update" | "delete" | "approve" | "export";

export type ModuleKey =
  | "dashboard"
  | "patients"
  | "appointments"
  | "emr"
  | "prescriptions"
  | "laboratory"
  | "pharmacy"
  | "billing"
  | "reports"
  | "analytics"
  | "notifications"
  | "settings"
  | "auditLogs";

export const rolePermissions: Record<Role, Partial<Record<ModuleKey, Permission[]>>> = {
  Admin: {
    dashboard: ["read", "export"],
    patients: ["read", "create", "update", "delete", "export"],
    appointments: ["read", "create", "update", "delete"],
    emr: ["read", "export"],
    prescriptions: ["read", "approve"],
    laboratory: ["read", "update"],
    pharmacy: ["read", "update"],
    billing: ["read", "create", "update", "approve", "export"],
    reports: ["read", "export"],
    analytics: ["read", "export"],
    notifications: ["read", "create", "update"],
    settings: ["read", "create", "update", "delete", "approve"],
    auditLogs: ["read", "export"],
  },
  Doctor: {
    dashboard: ["read"],
    patients: ["read", "update"],
    appointments: ["read", "update"],
    emr: ["read", "create", "update"],
    prescriptions: ["read", "create", "update", "approve"],
    laboratory: ["read", "create"],
    reports: ["read"],
    analytics: ["read"],
    notifications: ["read", "create"],
  },
  Reception: {
    dashboard: ["read"],
    patients: ["read", "create", "update"],
    appointments: ["read", "create", "update", "delete"],
    billing: ["read", "create"],
    notifications: ["read", "create"],
  },
  Patient: {
    dashboard: ["read"],
    appointments: ["read", "create"],
    emr: ["read"],
    prescriptions: ["read"],
    laboratory: ["read"],
    billing: ["read"],
    notifications: ["read"],
  },
  Nurse: {
    dashboard: ["read"],
    patients: ["read", "update"],
    appointments: ["read", "update"],
    emr: ["read", "create", "update"],
    laboratory: ["read", "create"],
  },
  Pharmacist: {
    dashboard: ["read"],
    prescriptions: ["read", "update", "approve"],
    pharmacy: ["read", "create", "update"],
    notifications: ["read", "create"],
  },
  Laboratory: {
    dashboard: ["read"],
    laboratory: ["read", "create", "update", "approve"],
    patients: ["read"],
    emr: ["read"],
    notifications: ["read", "create"],
  },
};

export function can(role: Role, module: ModuleKey, permission: Permission) {
  return Boolean(rolePermissions[role][module]?.includes(permission));
}
